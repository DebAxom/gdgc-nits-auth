<script>
	let { data } = $props();
</script>

<div class="space-y-6 max-w-md mx-auto animate-fade-in w-full px-4">
	<div class="space-y-2">
		<h1 class="text-3xl font-bold tracking-tight text-zinc-900">Hello, {data.user?.name || 'User'}!</h1>
		<p class="text-zinc-500 text-sm">You have successfully signed in using email verification. Here are your session details.</p>
	</div>

	<div class="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-4">
		<h2 class="text-lg font-bold text-zinc-800 border-b border-zinc-100 pb-3">Account Details</h2>
		<div class="space-y-3">
			<div class="flex justify-between text-sm">
				<span class="text-zinc-500 font-medium">Name</span>
				<span class="text-zinc-900 font-semibold">{data.user?.name}</span>
			</div>
			<div class="flex justify-between text-sm">
				<span class="text-zinc-500 font-medium">Email Address</span>
				<span class="text-zinc-900 font-semibold">{data.user?.email}</span>
			</div>
		</div>
	</div>

	<div class="flex flex-col sm:flex-row gap-3 pt-2">
		<a 
			href="/change-password" 
			class="flex-1 text-center px-4 py-2.5 bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 text-sm font-semibold rounded-xl transition-all shadow-sm"
		>
			Change Password
		</a>
		<form action="/logout" method="POST" class="flex-1">
			<button 
				type="submit" 
				class="w-full text-center px-4 py-2.5 bg-rose-50 text-rose-600 hover:bg-rose-100 text-sm font-semibold rounded-xl transition-all border border-rose-100 shadow-sm cursor-pointer"
			>
				Sign out
			</button>
		</form>
	</div>
</div>

<style>
	.animate-fade-in {
		animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: translateY(4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>