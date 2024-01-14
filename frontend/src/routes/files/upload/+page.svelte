<script lang="ts">
	const CHUNK_SIZE = 10000000; // 10 mb/s
	import { APIClient } from './../../../axios/upstream';
	import errorToast from '../../../toastHelpers/errorToast';

	let fileList: FileList | undefined;
	let fileInput: HTMLInputElement;
	let name: string;
	let currentChunk = 0;
	let chunks = 0;
	let inputDisabled = false;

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

		afterUploadCleanup();
	}

	async function uploadFile() {
		const file = fileList?.[0];
		if (!file) {
			return errorToast('No file chosen');
		}
		if (currentChunk === 0) {
			const blob = new Blob([file], { type: file?.type });
			const start = currentChunk * CHUNK_SIZE;
			const fd = new FormData();

			fd.append('chunk', blob.slice(start, Math.min(start + CHUNK_SIZE, blob.size)));
			fd.append('name', name);
			fd.append('chunks', Math.ceil(blob.size / CHUNK_SIZE).toString());
			fd.append('chunkSize', CHUNK_SIZE.toString());
			fd.append('size', blob.size.toString());
			fd.append('mimeType', file.type);

			const response = await APIClient.post<{
				id: string;
				currentChunk: number;
				chunks: number;
				status: number;
			}>('upl/initial', fd);

			// already uploaded
			if (response.data.status === 1) {
				afterUploadCleanup();
				errorToast('File has already been uploaded');
				return;
			}
			currentChunk = response.data.currentChunk;
			chunks = response.data.chunks;

			continueUpload(response.data.id);
		}
	}
</script>

<div class="bg-primary/5 border border-primary/50 w-96 ml-4 mt-4 rounded-sm p-2">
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
	<label class="form-control w-full">
		<div class="label">
			<span class="label-text">File:</span>
		</div>
		<input
			type="file"
			class="file-input file-input-bordered file-input-xs w-full max-w-x h-10"
			bind:files={fileList}
			bind:this={fileInput}
			disabled={inputDisabled}
		/>
	</label>
	{#if inputDisabled}
		<progress class="progress w-56" value={currentChunk} max={chunks}></progress>
	{/if}
	<button class="btn btn-outline mt-8 p-1 w-full min-h-8" on:click={uploadFile}>Upload</button>
</div>
