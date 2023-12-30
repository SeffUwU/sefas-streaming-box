<script lang="ts">
	import { fileList } from '../../../store/store';
	// import { type BaseFile, type ExtendedFile } from '../../$types';
	import { page } from '$app/stores';
	import type { BaseFile, ExtendedFile } from '../../../types';
	import ListFile from '../../../components/ListFile.svelte';
	import { get } from 'svelte/store';

	export const load = ({ params }: any) => {
		return {
			slug: params.slug
		};
	};
	let files: (BaseFile | ExtendedFile)[] = get(fileList);

	fileList.subscribe((v) => (files = v));
	$: deriveFileList = files.find(({ base }) => base === $page.params.folderName);
</script>

<div class="flex flex-col gap-2 mt-2">
	<a
		href="/"
		class="text-3xl font-bold bg-gray-100 h-12 flex items-center w-48 rounded-lg justify-center pr-1 hover:text-blue-400"
		>GO BACK</a
	>

	{#if deriveFileList?.children}
		{#each deriveFileList.children as file}
			<ListFile name={file.base} path={file.path} isDirectory={!!file?.children} />
		{/each}
	{/if}
</div>
