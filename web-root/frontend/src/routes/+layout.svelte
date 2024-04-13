<script lang="ts">
	import { getFileList } from '../axios/getFileList';
	import { updateQueueLength } from '../axios/getQueueLength';
	import { SvelteToast } from '@zerodevx/svelte-toast';
	import { onMount } from 'svelte';
	import '../app.css';
	import { APIClient } from '../axios/upstream';
	import { jwt, transcodingQueueLength, userData, videoList } from '../store/store';
	import { onLogoutCleanup } from '../axios/onLogoutCleanup';
	import IoIosInformationCircleOutline from 'svelte-icons/io/IoIosInformationCircleOutline.svelte';
	import { Tooltip, tooltip } from '@svelte-plugins/tooltips';

	$: shouldRenderButtons = !!$userData;
	$: {
		if ($jwt) {
			if (!$userData) {
				APIClient.get('usr-auth/self').then(({ data }) => {
					userData.set(data);
				});
			}

			if (!$videoList) {
				getFileList();
				updateQueueLength();
			}
		}
	}

	onMount(() => {
		setInterval(() => {
			if ($jwt) {
				updateQueueLength();
				getFileList();
			}
		}, 15000);
	});
</script>

<SvelteToast />
<div
	class="w-full md:h-16 bg-primary/5 border-b border-solid border-primary/50 flex flex-col-reverse md:flex-row items-center justify-between py-2"
>
	<div class="flex flex-col md:flex-row items-center">
		<h1
			class="text-3xl tracking-tight font-semibold ml-6 hidden md:block text-gray-50 hover:text-gray-200 uppercase"
		>
			<a href="/">sefa's streaming box</a>
		</h1>
		{#if shouldRenderButtons}
			<div class="divider divider-vertical md:divider-horizontal hidden md:flex"></div>
			<a href="/faq" class="text-blue-300">F.A.Q</a>
			<div class="divider divider-vertical md:divider-horizontal hidden md:flex"></div>
			<a href="/releases" class="text-blue-300">Releases</a>
			<div class="divider divider-vertical md:divider-horizontal hidden md:flex"></div>
			<a
				class="btn text-sm font-extrabold w-full md:w-auto mt-2 mb-2 md:mt-0 md:mb-0 !h-2"
				href="/files/upload">Upload file</a
			>
			<div class="divider divider-vertical md:divider-horizontal hidden md:flex"></div>
			<h1 class="flex items-center flex-nowrap gap-2">
				FILES IN QUEUE: <span class="text-green-300">{$transcodingQueueLength}</span>
				<Tooltip
					content="Queue for transcoding files into streamable formats. Shared across all users. Don't be greedy, don't hold the queue for all 24 episodes you wont watch today."
					position="bottom"
					maxWidth={400}
					arrow
					style={{ color: 'white' }}
				>
					<div class="w-6 h-6 text-white">
						<IoIosInformationCircleOutline />
					</div>
				</Tooltip>
			</h1>
		{/if}
	</div>
	{#if !shouldRenderButtons}
		<a class="btn md:mr-4 text-sm font-extrabold !h-2 no-animation" href="/user/login">LOGIN</a>
	{:else}
		<button class="btn md:mr-4 text-sm font-extrabold !h-2 no-animation" on:click={onLogoutCleanup}
			>LOGOUT</button
		>
	{/if}
</div>
<div class="p-2 h-full">
	<slot />
</div>
