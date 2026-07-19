import nodemailer from "nodemailer";
import { GMAIL_ADDRESS, GMAIL_APP_PASSWORD } from "$env/static/private";

const transporter = nodemailer.createTransport({
	service: "gmail",
	auth: {
		user: GMAIL_ADDRESS,
		pass: GMAIL_APP_PASSWORD
	}
});

/**
 * Send an OTP email.
 *
 * @param {string} email Recipient email address
 * @param {string|number} otp OTP code
 */
export async function sendOtpEmail(email, otp) { 
    console.log(`Sending OTP email to ${email} with OTP : ${otp}`);
	await transporter.sendMail({
		from: `"My App" <${GMAIL_ADDRESS}>`,
		to: email,
		subject: "Your Verification Code for a Simple Auth App",
		html: `
			<div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
				<h2>Email Verification</h2>

				<p>Your One-Time Password (OTP) is :</p>

				<div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; padding: 16px; text-align: center; background: #f4f4f4; border-radius: 8px; ">
					${otp}
				</div>

				<p style="margin-top: 20px;">
					This OTP is valid for <strong>5 minutes</strong>.
				</p>

				<p>If you didn't request this code, you can safely ignore this email.</p>

				<hr />

				<p style="font-size: 12px; color: #666;">
					Do not share this OTP with anyone.
				</p>
			</div>
		`
	});
}