<script lang="ts">
	import '../app.css';
	import { apiKey } from '../store/store';
	import { SvelteToast } from '@zerodevx/svelte-toast';
</script>

<SvelteToast />
<div
	class="w-full md:h-16 bg-primary/5 border-b border-solid border-primary/50 flex flex-col md:flex-row items-center justify-between py-2"
>
	<div class="flex flex-col md:flex-row items-center">
		<h1
			class="text-3xl tracking-tight font-semibold ml-6 text-gray-50 hover:text-gray-200 uppercase"
		>
			<a href="/">Sefa's streaming box</a>
		</h1>
		<div class="divider divider-vertical md:divider-horizontal hidden md:flex"></div>
		<h2 class="hidden md:block">API KEY:</h2>
		<div class="ml-2 rounded-lg flex items-center justify-end mt-4 md:mt-0">
			<input
				bind:value={$apiKey}
				id="apiKey"
				class="input input-bordered input-primary bg-primary/5 text-gray-50 md:w-[650px] text-md h-10 !outline-none"
			/>
		</div>
	</div>

	<a
		class="btn btn-outline btn-primary mr-4 text-2xl font-extrabold shadow-lg hidden md:flex"
		href="/api/docs">API</a
	>
</div>
<div class="p-2">
	<slot />
</div>
