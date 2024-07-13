<script lang="ts">
	import { PUBLIC_API_URL } from '$env/static/public';
	import { getFileList } from '../axios/getFileList';
	import { updateQueueLength } from '../axios/getQueueLength';
	import { APIClient } from '../axios/upstream';
	import { statusColorMap } from '../const/consts';
	import errorToast from '../toastHelpers/errorToast';
	import type { UploadedVideo } from '../$types/types';
	import { toast } from '@zerodevx/svelte-toast';
	import { TranscodedStatusEnum, UploadedVideoStatusEnum } from '../enums/enums';
	import { watchedList } from '@/store/store';
	import { get } from 'svelte/store';

	export let onSelect: (id: string) => void;
	export let data: UploadedVideo;
	export let status: TranscodedStatusEnum = data.transcodedStatus;
	export let selected: boolean = false;

	let title = data.name;
	let watched = !!get(watchedList)?.has?.(data.id) || false;

	$: {
		if (watched) {
			watchedList.set((get(watchedList) || new Set([data.id]))?.add?.(data.id));
		} else {
			const list = get(watchedList) ?? new Set();
			list?.delete?.(data.id);
			watchedList.set(list);
		}
	}
	const copyUrlFn = () => {
		if (status === TranscodedStatusEnum.IN_PROGRESS) {
			errorToast('Cannot copy video URL until video is finished transcoding.');
			return;
		}
		const temp = title;
		title = 'Copied!';

		setTimeout(() => {
			title = temp;
		}, 500);

		navigator.clipboard.writeText(
			`${PUBLIC_API_URL}/stream/${data.user.handle}/${data.id}.${data.mimeType?.split('/').pop()}`
		);
		watched = true;
	};

	const addConvertQueue = async () => {
		if (data.status === UploadedVideoStatusEnum.IN_PROGRESS) {
			errorToast(
				'Video is not finished uploading. Finish uploading this file before trying to convert it.'
			);
			return;
		}
		await APIClient.post(`/transcode/${data.id}`);
		toast.push('Added video to queue.');
		updateQueueLength();
		getFileList();
	};
</script>

<div class="flex overflow-hidden">
	<input
		type="checkbox"
		class="checkbox mt-5 mr-2"
		checked={selected}
		on:click={() => onSelect(data.id)}
	/>

	<button
		class={'btn flex-1 mt-2 text-md md:text-xl text-left justify-start overflow-ellipsis line-clamp-1 whitespace-nowrap flex flex-nowrap no-animation rounded-l-none border-l-4' +
			(watched ? ' bg-slate-700 hover:bg-slate-800 hover:border-slate-700' : '') +
			` ${statusColorMap[status]}`}
		on:click={copyUrlFn}
	>
		<!-- <div class={`p-1.5  border-2 border-gray-100 rounded-full `}></div> -->
		{title}
	</button>
	{#if data.transcodedStatus === TranscodedStatusEnum.NOT_TRANSCODED}
		<button class="btn btn-bloc mt-2 ml-2" on:click={addConvertQueue}> CONVERT </button>
	{/if}
</div>
