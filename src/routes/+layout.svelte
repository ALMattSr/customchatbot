<script>
	import '../app.css';

	let { children } = $props();
</script>

<!-- example of a dynamic link for logged in users vs logged out users -->
<!-- <nav>
	{#if $user}
		<a href="/dashboard">Dashboard</a>
	{:else}
		<a href="/login">Login</a>
	{/if}
</nav> -->
{@render children()}

<!-- asdf change to your fonts ;) -->
<style>
	:global(body) {
		/* font-family: 'Open Sans', serif; */
		font-family: 'DM Sans', serif;
		font-weight: 500;

		/* font-size: 18px; */
		/* font-weight: 400; */
		/* letter-spacing: 0.04em; */
	}

	:global(h1, h2, h3, h4, h5, h6, .special-font) {
		/* font-family: 'Chillax', sans-serif; */
		/* font-family: 'Catamaran', serif; */
		font-family: 'DM Sans', serif;

		/* font-weight: 700; */
	}

	:global(mark) {
		background-color: #ffaeff;
	}
</style>
