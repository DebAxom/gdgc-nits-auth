<script>
	let { form } = $props();
</script>

<div class="space-y-6 max-w-md mx-auto animate-fade-in w-full px-4">
	<div class="space-y-2">
		<h1 class="text-3xl font-bold tracking-tight text-zinc-900">Change Password</h1>
		<p class="text-zinc-500 text-sm">Update the password for your account.</p>
	</div>

	{#if form?.success}
		<div class="bg-emerald-50 text-emerald-600 text-sm font-medium border border-emerald-100 rounded-xl p-4 space-y-3 shadow-sm">
			<p>Your password has been changed successfully.</p>
			<a href="/" class="inline-block text-xs font-bold underline hover:text-emerald-800">
				Back to Dashboard
			</a>
		</div>
	{:else}
		<form method="POST" class="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-4">
			<div class="space-y-1">
				<label for="currentPassword" class="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Current Password</label>
				<input 
					type="password" 
					id="currentPassword" 
					name="currentPassword" 
					required 
					placeholder="Enter current password" 
					class="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-zinc-900 transition-colors"
				/>
			</div>

			<div class="space-y-1">
				<label for="newPassword" class="text-xs font-semibold text-zinc-500 uppercase tracking-wider">New Password</label>
				<input 
					type="password" 
					id="newPassword" 
					name="newPassword" 
					required 
					placeholder="Enter new password" 
					class="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-zinc-900 transition-colors"
				/>
			</div>

			<div class="space-y-1">
				<label for="confirmPassword" class="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Confirm New Password</label>
				<input 
					type="password" 
					id="confirmPassword" 
					name="confirmPassword" 
					required 
					placeholder="Re-enter new password" 
					class="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-zinc-900 transition-colors"
				/>
			</div>

			{#if form?.error}
				<div class="p-3 bg-rose-50 text-rose-600 text-sm font-medium border border-rose-100 rounded-lg">
					{form.error}
				</div>
			{/if}

			<div class="pt-2 flex items-center justify-between">
				<a href="/" class="text-sm font-semibold text-zinc-500 hover:text-zinc-900 transition-colors">
					Cancel
				</a>
				<button 
					type="submit" 
					class="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
				>
					Update Password
				</button>
			</div>
		</form>
	{/if}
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
