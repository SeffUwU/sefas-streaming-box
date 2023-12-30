<script lang="ts">
	import { goto } from '$app/navigation';
	import { PUBLIC_API_URL } from '$env/static/public';
	export let name: string;
	export let path: string;
	export let isDirectory: boolean;
	const copyUrlFn = () => {
		navigator.clipboard.writeText(
			`${PUBLIC_API_URL}/stream/${path.replace('%%BASE_FOLDER%%\\', '')}`
		);
	};
	const goFolder = () => {
		goto(`/f/${name}`);
	};
</script>

<button
	class={`text-3xl font-bold bg-gray-100 p-2 rounded-md hover:cursor-pointer ` +
		`select-none hover:text-blue-400 hover:bg-gray-200 transition-all duration-75 ` +
		`text-left active:bg-slate-300 ${
			isDirectory ? 'bg-[#FFE9A2] hover:bg-[#F8D775] text-black hover:text-black' : ''
		}`}
	on:click={isDirectory ? goFolder : copyUrlFn}
>
	{name}
</button>
