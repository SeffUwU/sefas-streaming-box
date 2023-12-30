<script lang="ts">
	import '../app.css';
	import { apiKey } from '../store/store';
	import { SvelteToast } from '@zerodevx/svelte-toast';
</script>

<SvelteToast />
<div
	class="w-full h-16 bg-primary/5 border-b border-solid border-primary/50 flex items-center justify-between py-2"
>
	<div class="flex items-center">
		<h1 class="text-3xl tracking-tight font-semibold ml-2 text-gray-700">Sefa's streaming box</h1>
		<div class="ml-8 rounded-lg flex items-center justify-end">
			<input
				bind:value={$apiKey}
				id="apiKey"
				class="input input-bordered input-primary bg-primary/5 text-gray-700 w-[600px] !outline-none"
			/>
		</div>
	</div>

	<a class="btn btn-outline btn-primary mr-4 text-2xl font-extrabold shadow-lg" href="/api/docs"
		>API</a
	>
</div>
<div class="p-2">
	<slot />
</div>
