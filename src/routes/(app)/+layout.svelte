<script>
	let { children } = $props();
</script>

<div class="min-h-screen bg-zinc-50 text-zinc-900 font-sans antialiased selection:bg-zinc-200 flex items-center justify-center py-12">
	<main class="w-full">
		{@render children()}
	</main>
</div>