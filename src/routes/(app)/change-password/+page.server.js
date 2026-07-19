import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import bcrypt from 'bcrypt';

export const actions = {
    default: async ({ request, locals }) => {
        const user = locals.user;
        if (!user) {
            return fail(401, { error: 'Unauthorized.' });
        }

        const data = await request.formData();
        const currentPassword = data.get('currentPassword');
        const newPassword = data.get('newPassword');
        const confirmPassword = data.get('confirmPassword');

        if (!currentPassword || !newPassword || !confirmPassword) {
            return fail(400, {
                error: 'All fields are required.'
            });
        }

        if (newPassword !== confirmPassword) {
            return fail(400, {
                error: 'New passwords do not match.'
            });
        }

        if (newPassword.length < 6) {
            return fail(400, {
                error: 'Password must be at least 6 characters long.'
            });
        }

        try {
            // Fetch user's current password hash from db
            const result = await db.query(
                'SELECT password_hash FROM users WHERE email = $1',
                [user.email]
            );

            if (result.rows.length === 0) {
                return fail(404, {
                    error: 'User not found.'
                });
            }

            const dbUser = result.rows[0];

            // Verify current password
            const isValid = await bcrypt.compare(currentPassword, dbUser.password_hash);
            if (!isValid) {
                return fail(400, {
                    error: 'Incorrect current password.'
                });
            }

            // Hash new password and update db
            const newPasswordHash = await bcrypt.hash(newPassword, 10);
            await db.query(
                'UPDATE users SET password_hash = $1 WHERE email = $2',
                [newPasswordHash, user.email]
            );

            return {
                success: true
            };
        } catch (err) {
            console.error('Change password error:', err);
            return fail(500, {
                error: 'An unexpected error occurred. Please try again.'
            });
        }
    }
};
