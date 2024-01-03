<script lang="ts">
	import { goto } from '$app/navigation';
	import { PUBLIC_API_URL } from '$env/static/public';
	export let name: string;
	export let path: string;
	export let isDirectory: boolean;
	export let parent: string | undefined;
	const copyUrlFn = () => {
		navigator.clipboard.writeText(
			`${PUBLIC_API_URL}/stream/${path.replace('%%BASE_FOLDER%%\\', '')}`
		);
	};
	const goFolder = () => {
		goto(`/f/${parent ? `${parent}/` : ''}${name}`);
	};
</script>

<button
	class="btn btn-outline btn-primary mt-2 w-[900px] text-xl justify-start"
	on:click={isDirectory ? goFolder : copyUrlFn}
>
	{name}
</button>
