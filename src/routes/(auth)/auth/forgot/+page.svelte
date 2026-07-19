<script>
	let { form } = $props();
</script>

<div class="w-full h-full max-w-sm flex flex-col">
	<div class="mt-25">
		<h1 class="text-3xl font-semibold text-zinc-800 mb-2">Reset Password</h1>
		<p class="text-zinc-600 mb-6">
			{#if form?.step === 'verify'}
				Enter the OTP sent to your email and your new password.
			{:else if form?.step === 'completed'}
				Password reset completed.
			{:else}
				Recover your account password.
			{/if}
		</p>
	</div>

	{#if form?.step === 'completed'}
		<div class="auth-form">
			<div class="mb-4 p-3 bg-emerald-50 text-emerald-600 text-sm font-medium border border-emerald-100 rounded">
				Password reset successfully ! You can now log in with your new password.
			</div>
			<a href="/auth/login" class="block w-full text-center py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition-colors">
				Go to Login
			</a>
		</div>
	{:else if form?.step === 'verify'}
		<form class="auth-form" method="POST" action="?/verifyOtp">
			<input type="hidden" name="email" value={form.email} />
			
			<div class="mb-4">
				<label for="otp" class="block text-sm font-medium text-zinc-700 mb-1">OTP Code</label>
				<input type="text" id="otp" name="otp" autocomplete="off" placeholder="Enter 6-digit OTP" required class="w-full px-3 py-2 border border-zinc-300 rounded" />
			</div>

			<div class="mb-4">
				<label for="password" class="block text-sm font-medium text-zinc-700 mb-1">New Password</label>
				<input type="password" id="password" name="password" autocomplete="off" placeholder="Enter new password" required class="w-full px-3 py-2 border border-zinc-300 rounded" />
			</div>

			<button type="submit" class="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition-colors cursor-pointer">
				Verify & Reset Password
			</button>

			{#if form?.error}
				<div class="mt-4 p-3 bg-rose-50 text-rose-600 text-sm font-medium border border-rose-100 rounded">
					{form.error}
				</div>
			{/if}

			<p class="mt-4 text-center text-sm text-zinc-600">
				Didn't get code ? <a href="/auth/forgot" class="text-blue-500 hover:underline">Restart</a>
			</p>
		</form>
	{:else}
		<form class="auth-form" method="POST" action="?/sendOtp">
			<div class="mb-4">
				<label for="email" class="block text-sm font-medium text-zinc-700 mb-1">Email Address</label>
				<input type="email" id="email" name="email" autocomplete="off" placeholder="Email" required class="w-full px-3 py-2 border border-zinc-300 rounded" />
			</div>

			<button type="submit" class="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition-colors cursor-pointer">
				Send OTP
			</button>

			{#if form?.error}
				<div class="mt-4 p-3 bg-rose-50 text-rose-600 text-sm font-medium border border-rose-100 rounded">
					{form.error}
				</div>
			{/if}

			<p class="mt-4 text-center text-sm text-zinc-600">
				Remembered password ? <a href="/auth/login" class="text-blue-500 hover:underline">Back to Login</a>
			</p>
		</form>
	{/if}
</div>