<script lang="ts">
	import { goto } from '$app/navigation';
	import { PUBLIC_API_URL } from '$env/static/public';
	export let name: string;
	export let path: string;
	export let isDirectory: boolean;
	export let parent: string = null;
	const copyUrlFn = () => {
		const temp = name;
		name = 'Copied!';
		setTimeout(() => {
			name = temp;
		}, 500);
		navigator.clipboard.writeText(
			`${PUBLIC_API_URL}/stream/${path.replace('%%BASE_FOLDER%%\\', '')}`
		);
	};
	const goFolder = () => {
		goto(`/f/${parent ? `${parent}/` : ''}${name}`);
	};
</script>

<button
	class="btn btn-block mt-2 text-md md:text-xl text-left justify-start overflow-ellipsis line-clamp-1 whitespace-nowrap truncate"
	on:click={isDirectory ? goFolder : copyUrlFn}
>
	{name}
</button>
