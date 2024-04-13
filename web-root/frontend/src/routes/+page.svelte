<script lang="ts">
	import UserLink from '../components/UserLink.svelte';
	import { videoList } from '../store/store';
</script>

<svelte:head>
	<title>Sefa's streaming box</title>
</svelte:head>

{#if videoList}
	{#each Object.keys($videoList || {}) as key}
		<UserLink href={`user/${key}/videos`} title={key} />
	{/each}
{/if}
