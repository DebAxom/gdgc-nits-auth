<script>
	import { page } from '$app/stores';
	let status = $derived($page.status || 404);
	let message = $derived($page.error?.message || 'Page not found');
</script>

<svelte:head>
	<title>{status} - Error</title>
</svelte:head>

<div class="min-h-screen bg-zinc-50 text-zinc-900 font-sans antialiased selection:bg-zinc-200 flex items-center justify-center py-12 px-4">
	<main class="w-full max-w-md mx-auto text-center space-y-6 animate-fade-in">
		<div class="space-y-2">
			<!-- Status Code -->
			<h1 class="text-7xl font-extrabold tracking-tight text-zinc-900">
				{status}
			</h1>
			<p class="text-zinc-500 text-sm max-w-sm mx-auto leading-relaxed">
				{#if status === 404 && message === 'Page not found'}
					The page you are looking for does not exist. It might have been relocated, renamed, or is temporarily unavailable.
				{:else}
					{message}
				{/if}
			</p>
		</div>

		<div class="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-4">
			<div class="flex flex-col sm:flex-row gap-3">
				<button 
					onclick={() => history.back()} 
					class="flex-1 text-center px-4 py-2.5 bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 text-sm font-semibold rounded-xl transition-all shadow-sm cursor-pointer"
				>
					Go Back
				</button>
				<a 
					href="/" 
					class="flex-1 text-center px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
				>
					Go Home
				</a>
			</div>
		</div>
	</main>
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
