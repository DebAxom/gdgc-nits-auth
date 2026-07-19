<script>
	let { form } = $props();
</script>

<div class="w-full h-full max-w-sm flex flex-col">
	<div class="mt-25">
		<h1 class="text-3xl font-semibold text-zinc-800 mb-2">Register</h1>
		<p class="text-zinc-900">
			{#if form?.step === 'verify'}
				Enter the OTP sent to your email to verify your account.
			{:else}
				Create a new account
			{/if}
		</p>
	</div>

	{#if form?.step === 'verify'}
		<form class="auth-form mt-6" method="POST" action="?/register">
			<input type="hidden" name="email" value={form.email} />
			
			<div class="mb-4">
				<label for="otp" class="block text-sm font-medium text-zinc-700 mb-1">OTP Code</label>
				<input type="text" id="otp" name="otp" autocomplete="off" placeholder="Enter 6-digit OTP" required class="w-full px-3 py-2 border border-zinc-300 rounded" />
			</div>

			<button type="submit" class="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition-colors cursor-pointer">
				Verify & Complete Registration
			</button>

			{#if form?.error}
				<div class="mt-4 p-3 bg-rose-50 text-rose-600 text-sm font-medium border border-rose-100 rounded">
					{form.error}
				</div>
			{/if}

			<p class="mt-4 text-center text-sm text-zinc-600">
				Didn't get code? <a href="/auth/register" class="text-blue-500 hover:underline">Restart</a>
			</p>
		</form>
	{:else}
		<form class="auth-form mt-6" method="POST" action="?/sendOtp">
			<input type="email" name="email" value={form?.email ?? ''} autocomplete="off" placeholder="Email" required />
			<input type="text" name="name" value={form?.name ?? ''} autocomplete="off" placeholder="Name" required />
			<input type="password" name="password" autocomplete="off" placeholder="Password" required />
			<button type="submit" class="cursor-pointer">Register</button>
			{#if form?.error}
				<div class="mb-4 p-3 bg-rose-50 text-rose-600 text-sm font-medium border border-rose-100">
					{form.error}
				</div>
			{/if}
			<p class="mt-4">Already have account ? <a href="/auth/login" class="text-blue-500">Login</a></p>
		</form>
	{/if}
</div>