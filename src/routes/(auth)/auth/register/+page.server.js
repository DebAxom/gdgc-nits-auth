import { fail, redirect } from '@sveltejs/kit';
import { createAccessToken, createRefreshToken } from '$lib/server/jwt.js';
import bcrypt from 'bcrypt';
import { db, redis } from '$lib/server/db';
import { sendOtpEmail } from '$lib/server/email.js';

export const actions = {
    sendOtp: async ({ request }) => {
        const data = await request.formData();
        const email = data.get('email');
        const name = data.get('name');
        const password = data.get('password');

        if (!email || !name || !password) {
            return fail(400, {
                email,
                name,
                error: 'Email, name, and password are required.'
            });
        }

        try {
            // Check if user already exists
            const result = await db.query(
                'SELECT email FROM users WHERE email = $1',
                [email]
            );

            if (result.rows.length > 0) {
                return fail(400, {
                    email,
                    name,
                    error: 'Email is already registered.'
                });
            }

            // Generate a 6-digit OTP code
            const otp = Math.floor(100000 + Math.random() * 900000).toString();

            // Hash the password beforehand
            const passwordHash = await bcrypt.hash(password, 10);

            // Store registration payload in Redis (expires in 10 minutes)
            const registrationData = {
                name,
                passwordHash,
                otp
            };
            await redis.set(`register:${email}`, registrationData, { ex: 600 });

            // Send verification email
            try {
                await sendOtpEmail(email, otp);
            } catch (emailErr) {
                console.error('Failed to send registration OTP email:', emailErr);
                return fail(500, {
                    email,
                    name,
                    error: 'Failed to send verification email. Please check the email address or try again later.'
                });
            }

            // Log OTP to console for developer verification
            console.log(`[OTP] Registration OTP for ${email}: ${otp}`);

            return {
                success: true,
                step: 'verify',
                email
            };
        } catch (err) {
            console.error('Send registration OTP error:', err);
            return fail(500, {
                email,
                name,
                error: 'An unexpected error occurred.'
            });
        }
    },

    register: async ({ request, cookies }) => {
        const data = await request.formData();
        const email = data.get('email');
        const otp = data.get('otp');

        if (!email || !otp) {
            return fail(400, {
                email,
                step: 'verify',
                error: 'OTP is required.'
            });
        }

        try {
            // Retrieve registration data from Redis
            const regData = await redis.get(`register:${email}`);
            if (!regData) {
                return fail(400, {
                    email,
                    error: 'Registration session expired. Please register again.'
                });
            }

            // Verify OTP
            if (regData.otp !== otp) {
                return fail(400, {
                    email,
                    step: 'verify',
                    error: 'Invalid or expired OTP.'
                });
            }

            // OTP is correct! Insert new user into Postgres
            const insertResult = await db.query(
                'INSERT INTO users (email, name, password_hash) VALUES ($1, $2, $3) RETURNING email, name',
                [email, regData.name, regData.passwordHash]
            );

            const newUser = insertResult.rows[0];

            // Delete registration session from Redis
            await redis.del(`register:${email}`);

            // Log them in immediately
            const userPayload = {
                email: newUser.email,
                name: newUser.name
            };

            const accessToken = await createAccessToken(userPayload);
            const refreshToken = await createRefreshToken(newUser.email);

            const isLocalhost = request.url.includes('localhost') || request.url.includes('127.0.0.1');

            const cookieOptions = {
                path: '/',
                httpOnly: true,
                sameSite: 'strict',
                secure: !isLocalhost
            };

            cookies.set('access_token', accessToken, { ...cookieOptions, maxAge: 60 * 15 });
            cookies.set('refresh_token', refreshToken, { ...cookieOptions, maxAge: 60 * 60 * 24 * 7 });

        } catch (err) {
            console.error('Complete registration error:', err);
            return fail(500, {
                email,
                step: 'verify',
                error: 'An unexpected error occurred.'
            });
        }

        throw redirect(303, '/');
    }
};