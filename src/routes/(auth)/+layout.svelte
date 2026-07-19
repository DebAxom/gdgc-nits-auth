<script>
	let { children } = $props();
</script>

<div class="w-full h-dvh flex flex-row p-2.5">
	<div class="w-full h-full md:w-2/5 p-8 flex flex-col items-center">
		{@render children()}
	</div>

	<!-- Hidden on mobile -->
	<div class="hidden md:flex md:w-3/5 items-center justify-center p-10 relative overflow-hidden bg-transparent">
		<div class="absolute top-0 left-0 w-full h-full bg-[#0066f6] z-10"></div>
		<div class="relative z-20 text-center">
			<h1 class="text-4xl font-bold text-white mb-4">Welcome to Simple Auth</h1>
			<p class="text-lg text-white/90">A simple authentication system built with SvelteKit and Tailwind CSS.</p>
		</div>
	</div>
</div>