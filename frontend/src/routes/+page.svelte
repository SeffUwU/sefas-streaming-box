<script lang="ts">
	import { type BaseFile, type ExtendedFile } from '../types';
	import ListFile from '../components/ListFile.svelte';
	import { fileList } from '../store/store';

	let files: (BaseFile | ExtendedFile)[] = [];

	fileList.subscribe((v) => (files = v));
</script>

<div class="flex flex-col gap-2 mt-2 overflow-x-hidden">
	{#each files as file}
		<ListFile name={file.base} path={file.path} isDirectory={!!file?.children} />
	{/each}
</div>
