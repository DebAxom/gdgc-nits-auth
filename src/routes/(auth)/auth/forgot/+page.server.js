import { fail } from '@sveltejs/kit';
import { db, redis } from '$lib/server/db';
import bcrypt from 'bcrypt';
import { sendOtpEmail } from '$lib/server/email.js';

export const actions = {
    sendOtp: async ({ request }) => {
        const data = await request.formData();
        const email = data.get('email');

        if (!email) {
            return fail(400, {
                email,
                error: 'Email is required.'
            });
        }

        try {
            // Check if user exists in pg
            const result = await db.query(
                'SELECT email FROM users WHERE email = $1',
                [email]
            );

            if (result.rows.length === 0) {
                return fail(400, {
                    email,
                    error: 'Email is not registered.'
                });
            }

            // Generate a 6-digit OTP code
            const otp = Math.floor(100000 + Math.random() * 900000).toString();

            // Save OTP in Redis (valid for 5 minutes)
            await redis.set(`otp:${email}`, otp, { ex: 300 });

            // Send password reset email
            try {
                await sendOtpEmail(email, otp);
            } catch (emailErr) {
                console.error('Failed to send forgot password OTP email:', emailErr);
                return fail(500, {
                    email,
                    error: 'Failed to send OTP email. Please check your email address or try again later.'
                });
            }

            // Log OTP to console (user handles sending, we log for testing)
            console.log(`[OTP] Generated OTP for ${email}: ${otp}`);

            return {
                success: true,
                step: 'verify',
                email
            };
        } catch (err) {
            console.error('Send OTP error:', err);
            return fail(500, {
                email,
                error: 'An unexpected error occurred.'
            });
        }
    },

    verifyOtp: async ({ request }) => {
        const data = await request.formData();
        const email = data.get('email');
        const otp = data.get('otp');
        const password = data.get('password');

        if (!email || !otp || !password) {
            return fail(400, {
                email,
                step: 'verify',
                error: 'OTP and new password are required.'
            });
        }

        try {
            // Fetch OTP from Redis
            const storedOtp = await redis.get(`otp:${email}`);
            if (storedOtp.toString() !== otp) {
                return fail(400, {
                    email,
                    step: 'verify',
                    error: 'Invalid or expired OTP.'
                });
            }

            // OTP is valid! Let's update the user's password.
            const passwordHash = await bcrypt.hash(password, 10);
            await db.query(
                'UPDATE users SET password_hash = $1 WHERE email = $2',
                [passwordHash, email]
            );

            // Clean up OTP key from Redis
            await redis.del(`otp:${email}`);

            return {
                success: true,
                step: 'completed'
            };
        } catch (err) {
            console.error('Verify OTP error:', err);
            return fail(500, {
                email,
                step: 'verify',
                error: 'An unexpected error occurred.'
            });
        }
    }
};