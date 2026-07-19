<script>
	import { navigating } from '$app/stores';

	let visible = $state(false);
	let progress = $state(0);
	let timeout;
	let interval;

	$effect(() => {
		if ($navigating) {
			if (timeout) clearTimeout(timeout);
			if (interval) clearInterval(interval);

			progress = 0;
			visible = true;

			interval = setInterval(() => {
				if (progress < 70) {
					progress += Math.random() * 15;
				} else if (progress < 90) {
					progress += Math.random() * 3;
				}
			}, 150);
		} else {
			if (interval) clearInterval(interval);
			if (visible) {
				progress = 100;
				timeout = setTimeout(() => {
					visible = false;
					progress = 0;
				}, 300);
			}
		}

		return () => {
			if (timeout) clearTimeout(timeout);
			if (interval) clearInterval(interval);
		};
	});
</script>

{#if visible}
	<div class="fixed top-0 left-0 right-0 h-0.75 z-9999 pointer-events-none bg-transparent">
		<div class="h-full bg-linear-to-r from-blue-300 to-blue-500 transition-all duration-300 ease-out" style="width: {progress}%"></div>
	</div>
{/if}
