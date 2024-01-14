<script lang="ts">
	import { getFileList } from '../axios/getFileList';
	import ListFile from '../components/ListFile.svelte';
	import { fileList } from '../store/store';
	import { jwt } from './../store/store';

	$: {
		if ($jwt && !$fileList.length) {
			getFileList();
		}
	}
</script>

<div class="flex flex-col gap-2 mt-2 overflow-x-hidden">
	{#each $fileList as file}
		<ListFile name={file.base} path={file.path} isDirectory={!!file?.children} />
	{/each}
</div>
