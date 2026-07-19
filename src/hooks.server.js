import { redirect } from '@sveltejs/kit';
import { verifyAccessToken, verifyRefreshToken, createAccessToken, createRefreshToken } from '$lib/server/jwt.js';
import { db } from '$lib/server/db';

async function getUserByEmail(email) {
    try {
        const result = await db.query(
            'SELECT email, name FROM users WHERE email = $1',
            [email]
        );

        return result.rows[0] || null;
    } catch (err) {
        console.error('Error fetching user in hooks :', err);
        return null;
    }
}

export async function handle({ event, resolve }) {
    const { cookies, route } = event;

    const accessToken = cookies.get('access_token');
    const refreshToken = cookies.get('refresh_token');

    let user = null;

    if (accessToken) {
        user = await verifyAccessToken(accessToken);
    }

    if (!user && refreshToken) {
        const email = await verifyRefreshToken(refreshToken);

        if (email) {
            user = await getUserByEmail(email);

            if (user) {
                // token rotation
                const newAccessToken = await createAccessToken(user);
                const newRefreshToken = await createRefreshToken(user.email);

                const isLocalhost = event.url.hostname === 'localhost' || event.url.hostname === '127.0.0.1';

                const cookieOptions = {
                    path: '/',
                    httpOnly: true,
                    sameSite: 'strict',
                    secure: !isLocalhost
                };

                cookies.set('access_token', newAccessToken, { ...cookieOptions, maxAge: 60 * 15 });
                cookies.set('refresh_token', newRefreshToken, { ...cookieOptions, maxAge: 60 * 60 * 24 * 7 });
            }
        } else {
            cookies.delete('access_token', { path: '/' });
            cookies.delete('refresh_token', { path: '/' });
        }
    }

    event.locals.user = user;

    const routeId = route.id || '';

    if (routeId.startsWith('/(app)') && !user) {
        throw redirect(303, '/auth');
    }

    if (routeId.startsWith('/(auth)') && user) {
        throw redirect(303, '/');
    }

    return resolve(event);
}