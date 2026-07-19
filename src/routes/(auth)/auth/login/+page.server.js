import { fail, redirect } from '@sveltejs/kit';
import { createAccessToken, createRefreshToken } from '$lib/server/jwt.js';
import bcrypt from 'bcrypt';
import { db } from '$lib/server/db';

export const actions = {
    login: async ({ request, cookies }) => {

        const data = await request.formData();
        const email = data.get('email');
        const password = data.get('password');

        if (!email || !password) {
            return fail(400, {
                email,
                error: 'Email and password are required.'
            });
        }

        try {
            const result = await db.query(
                'SELECT email, name, password_hash FROM users WHERE email = $1',
                [email]
            );

            const user = result.rows[0];

            if (!user) {
                return fail(400, {
                    email,
                    error: 'Invalid email or password.'
                });
            }

            const isValid = await bcrypt.compare(password, user.password_hash);

            if (!isValid) {
                return fail(400, {
                    email,
                    error: 'Invalid email or password.'
                });
            }

            const userPayload = {
                email: user.email,
                name: user.name
            };

            const accessToken = await createAccessToken(userPayload);
            const refreshToken = await createRefreshToken(user.email);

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
            console.error('Database authentication error :', err);
            return fail(500, {
                email,
                error: 'An unexpected authentication error occurred.'
            });
        }

        throw redirect(303, '/');
    }
};