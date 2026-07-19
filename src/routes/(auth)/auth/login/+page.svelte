<script>
	let { form } = $props();
</script>

<div class="w-full h-full max-w-sm flex flex-col">
	<div class="mt-25">
		<h1 class="text-3xl font-semibold text-zinc-800 mb-2">Login</h1>
		<p class="text-zinc-900">Sign in to your account</p>
	</div>

	<form class="auth-form" method="POST" action="?/login">
		<input type="email" name="email" autocomplete="off" placeholder="Email" required />
		<input type="password" name="password" autocomplete="off" placeholder="Password" required />
		<button type="submit">Login</button>
		{#if form?.error}
			<div class="mb-4 p-3 bg-rose-50 text-rose-600 text-sm font-medium border border-rose-100">
				{form.error}
			</div>
		{/if}
		<p>Don't have an account ? <a href="/auth/register" class="text-blue-500">Register</a></p>
		<p>Forgot Password ? <a href="/auth/forgot" class="text-blue-500">Recover</a></p>
	</form>
</div>