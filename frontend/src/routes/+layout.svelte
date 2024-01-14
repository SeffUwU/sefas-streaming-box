<script lang="ts">
	import { SvelteToast, toast } from '@zerodevx/svelte-toast';
	import '../app.css';
	import { type TokenPayloadType } from './../../../backend/src/decorators/types/tokenPayload.type';
	import { APIClient } from './../axios/upstream';
	import { userData, onLogoutCleanup } from './../store/store';
	toast.pop(0);

	let shouldRenderButtons = !!$userData;
	$: {
		if ($userData === null) {
			console.log($userData);
			APIClient.get<TokenPayloadType>('usr-auth/self').then(({ data }) => {
				userData.set(data);
			});
		}
	}
</script>

<SvelteToast />
<div
	class="w-full md:h-16 bg-primary/5 border-b border-solid border-primary/50 flex flex-col md:flex-row items-center justify-between py-2"
>
	<div class="flex flex-col md:flex-row items-center">
		<h1
			class="text-3xl tracking-tight font-semibold ml-6 text-gray-50 hover:text-gray-200 uppercase"
		>
			<a href="/">sefa's streaming box</a>
		</h1>
		<div class="divider divider-vertical md:divider-horizontal hidden md:flex"></div>
		{#if shouldRenderButtons}
			<a class="btn mr-4 text-sm font-extrabold hidden md:flex !h-2" href="/files/upload"
				>Upload file</a
			>
		{/if}
	</div>
	{#if !shouldRenderButtons}
		<a class="btn mr-4 text-sm font-extrabold hidden md:flex !h-2" href="/user/log-in">LOGIN</a>
	{:else}
		<button class="btn mr-4 text-sm font-extrabold hidden md:flex !h-2" on:click={onLogoutCleanup}
			>LOGOUT</button
		>
	{/if}
</div>
<div class="p-2 h-full">
	<slot />
</div>
