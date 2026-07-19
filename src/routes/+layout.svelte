<script>
	import './layout.css';
	import favicon from '$lib/assets/logo.png';
	import Preloader from '$lib/components/Preloader.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Simple Auth</title>
</svelte:head>
<Preloader />
{@render children()}