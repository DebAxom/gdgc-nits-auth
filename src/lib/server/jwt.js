import { SignJWT, jwtVerify } from 'jose';

const ACCESS_SECRET = new TextEncoder().encode('mladmin-access-token-secret-key-change-this-in-production-12345');
const REFRESH_SECRET = new TextEncoder().encode('mladmin-refresh-token-secret-key-change-this-in-production-12345');

export async function createAccessToken(user) {
	return await new SignJWT({ user })
		.setProtectedHeader({ alg: 'HS256' })
		.setIssuedAt()
		.setExpirationTime('15m')
		.sign(ACCESS_SECRET);
}

export async function createRefreshToken(username) {
	return await new SignJWT({ username })
		.setProtectedHeader({ alg: 'HS256' })
		.setIssuedAt()
		.setExpirationTime('7d')
		.sign(REFRESH_SECRET);
}

export async function verifyAccessToken(token) {
	try {
		const { payload } = await jwtVerify(token, ACCESS_SECRET);
		return payload.user;
	} catch (err) {
		return null;
	}
}

export async function verifyRefreshToken(token) {
	try {
		const { payload } = await jwtVerify(token, REFRESH_SECRET);
		return payload.username;
	} catch (err) {
		return null;
	}
}
