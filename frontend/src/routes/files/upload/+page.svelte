<script lang="ts">
	import { getFileList } from '@/axios/getFileList';
	import { APIClient } from '@/axios/upstream';
	import type { UploadedVideoStatusEnum } from '@/enums/enums';
	import errorToast from '@/toastHelpers/errorToast';
	import { toast } from '@zerodevx/svelte-toast';

	const CHUNK_SIZE = 10_000_000; // 10 mb/s

	let fileList: FileList | undefined;
	let fileInput: HTMLInputElement;
	let name: string;
	let currentChunk = 0;
	let chunks = 0;
	let inputDisabled = false;

	function handleChange() {
		const file = fileList?.item(0);
		if (file) {
			name = file.name;
		}
	}
	function afterUploadCleanup() {
		fileInput.value = '';
		currentChunk = 0;
		chunks = 0;
		name = '';
		inputDisabled = false;
	}

	async function continueUpload(id: string) {
		const file = fileList?.[0];
		if (!file) {
			return errorToast('No file chosen');
		}

		inputDisabled = true;

		while (currentChunk < chunks) {
			const blob = new Blob([file], { type: file?.type });
			const start = currentChunk * CHUNK_SIZE;
			const fd = new FormData();

			fd.append('chunk', blob.slice(start, Math.min(start + CHUNK_SIZE, blob.size)));

			const response = await APIClient.post<{ id: string; currentChunk: number }>(
				`upl/continue/${id}`,
				fd
			);

			currentChunk = response.data.currentChunk;
		}
		toast.push('Finished uploading file.');
		getFileList();
		afterUploadCleanup();
	}

	async function uploadFile() {
		const file = fileList?.[0];
		if (!file) {
			return errorToast('No file chosen');
		}
		const blob = new Blob([file], { type: file?.type });
		const start = currentChunk * CHUNK_SIZE;
		const fd = new FormData();
		const sentChunks = Math.ceil(blob.size / CHUNK_SIZE).toString();
		fd.append('chunk', blob.slice(start, Math.min(start + CHUNK_SIZE, blob.size)));
		fd.append('name', name);
		fd.append('chunks', sentChunks);
		fd.append('chunkSize', CHUNK_SIZE.toString());
		fd.append('size', blob.size.toString());
		fd.append('mimeType', file.type);

		const response = await APIClient.post<{
			id: string;
			currentChunk: number;
			chunks: number;
			status: UploadedVideoStatusEnum;
		}>('upl/initial', fd);

		// already uploaded
		if (response.data.status === 'DONE') {
			const isLastChunk = Number(sentChunks) === 1;
			afterUploadCleanup();
			if (isLastChunk) {
				toast.push('Finished uploading file.');
			} else {
				errorToast('File has already been uploaded');
			}
			return;
		}
		currentChunk = response.data.currentChunk;
		chunks = response.data.chunks;

		continueUpload(response.data.id);
	}
</script>

<svelte:head>
	<title>Upload video</title>
</svelte:head>

<div class="flex items-center flex-col">
	<div class="bg-primary/5 border border-primary/50 md:w-[600px] mt-4 rounded-sm p-2">
		<label class="form-control w-full">
			<div class="label">
				<span class="label-text">Name:</span>
			</div>
			<input
				class="input input-bordered input-primary bg-primary/5 text-gray-50 text-md h-10 w-full max-w-full !outline-none"
				bind:value={name}
				disabled={inputDisabled}
			/>
		</label>
		<label class="form-control w-full mb-2">
			<div class="label">
				<span class="label-text">File:</span>
			</div>
			<input
				type="file"
				class="file-input file-input-bordered file-input-xs w-full max-w-x h-10"
				bind:files={fileList}
				bind:this={fileInput}
				on:change={handleChange}
				disabled={inputDisabled}
				accept="video/mp4,video/x-m4v,video/*"
			/>
		</label>
		{#if inputDisabled}
			<div class="bg-slate-600 p-4 pt-2 rounded-md">
				<p class="w-full text-center">Uploading...</p>
				<progress
					class="progress w-full progress-primary transition-all ease-linear duration-75"
					value={currentChunk}
					max={chunks}
				></progress>
				<p class="w-full text-center text-yellow-400 mt-2 text-sm">
					Upload speed is limited to 10mb max
				</p>
			</div>
		{/if}
		<button
			class="btn btn-outline mt-2 p-1 w-full min-h-8"
			on:click={uploadFile}
			disabled={inputDisabled}>Upload</button
		>
		<img
			src="/pics/upload_notice.png"
			alt="no creds? then you shouldn't be here!"
			class="mt-6 rounded-md"
		/>
	</div>
	<div class="bg-gray-700 rounded-md p-4 mt-4 md:w-[600px]">
		<p class="text-sm font-bold">
			<span class="text-green-300">NOTE:</span> If uploading fails for any reason, you can continue upload
			from the same place! Just make sure to use the same file.
		</p>
		<p class="text-sm font-bold text-yellow-300 text-center mt-2">
			(Continued uploads will not change names)
		</p>
	</div>
</div>
