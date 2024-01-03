<script lang="ts">
	import { fileList } from '../../../store/store';
	// import { type BaseFile, type ExtendedFile } from '../../$types';
	import { page } from '$app/stores';
	import type { BaseFile, ExtendedFile } from '../../../types';
	import ListFile from '../../../components/ListFile.svelte';
	import { get } from 'svelte/store';

	let current: (BaseFile | ExtendedFile) | undefined;
	let files: (BaseFile | ExtendedFile)[] = get(fileList);
	fileList.subscribe((v) => (files = v));

	$: folderPath = decodeURIComponent($page.params.folderName).split('/');
	$: backLinkHREF =
		folderPath.length > 1 ? `/f/${folderPath.slice(0, folderPath?.length - 1).join('/')}` : '/';
	$: {
		let iterationFile: BaseFile | ExtendedFile;
		for (let i = 0; i < folderPath.length; i++) {
			iterationFile = (folderPath.length > 1 ? current?.children : files)?.find(
				(f) => f.base === folderPath[i]
			)!;
		}
		current = iterationFile!;
	}
</script>

<div class="flex flex-col gap-2 mt-2 overflow-x-hidden">
	<a
		href={backLinkHREF}
		on:click={() => {
			current = undefined;
		}}
		class="btn btn-block mt-2 text-xl justify-start">{`< BACK`}</a
	>

	{#if current?.children}
		{#each current.children as file}
			<ListFile
				name={file.base}
				parent={$page.params.folderName}
				path={file.path}
				isDirectory={!!file?.children}
			/>
		{/each}
	{/if}
</div>
