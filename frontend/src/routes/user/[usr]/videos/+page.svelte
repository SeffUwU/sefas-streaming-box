<script lang="ts">
	import { page } from '$app/stores';
	import { toast } from '@zerodevx/svelte-toast';
	import { getFileList } from '../../../../axios/getFileList';
	import { APIClient } from '../../../../axios/upstream';
	import ConfirmationModal from '../../../../components/ConfirmationModal.svelte';
	import ListFile from '../../../../components/ListFile.svelte';
	import UserLink from '../../../../components/UserLink.svelte';
	import { videoList, watchedList } from '../../../../store/store';
	import errorToast from '../../../../toastHelpers/errorToast';
	import type { UploadedVideo } from '../../../../types/types.ts';
	import _ from 'lodash';
	import IoIosClose from 'svelte-icons/io/IoIosClose.svelte';
	import MdDeleteForever from 'svelte-icons/md/MdDeleteForever.svelte';
	import { get } from 'svelte/store';

	const handle = $page.params.usr;

	$: data = $videoList?.[handle] as UploadedVideo[];
	$: filteredData = _.sortBy(
		data?.filter((vid) => vid.name.toLowerCase().includes(filter.toLowerCase())),
		'name'
	);

	let selectedFiles = new Set<string>();

	let filter = '';
	let modalOpen = false;

	const onModalOpen = () => {
		{
			modalOpen = true;
		}
	};

	const onModalClose = () => {
		modalOpen = false;
	};

	const onDelete = async () => {
		toast.push('Started deleting files. Page will reload when deletion is done');

		for (const id of selectedFiles) {
			await APIClient.delete(`files/${id}`).catch((response) => {
				errorToast('Error occurred during file removal.');
			});
			const list = get(watchedList) ?? new Set<string>();
			list?.delete(id);
			watchedList.set(list);
		}

		getFileList();
		modalOpen = false;
	};

	const onSelect = async (id: string) => {
		if (selectedFiles.has(id)) {
			selectedFiles.delete(id);
		} else {
			selectedFiles.add(id);
		}
		selectedFiles = new Set(selectedFiles);
	};

	$: {
		console.log(selectedFiles);
	}
</script>

<svelte:head>
	<title>Videos of {$page.params.usr}</title>
</svelte:head>

<ConfirmationModal
	open={modalOpen}
	message={`Delete selected files ?`}
	onAccept={onDelete}
	onClose={onModalClose}
/>

<div class="w-full bg-gray-700 rounded-md p-2">
	<p>Check out <a href="/faq" class="text-blue-300">F.A.Q</a></p>
	<p>Hint: Click on file to copy URL</p>
</div>
<div class="p-2 flex flex-row items-end h-20 mt-2">
	<div>
		<label for="search-filter">Filter by name:</label>
		<div class="flex items-center mt-1">
			<input
				id="search-filter"
				class="input input-bordered input-primary bg-primary/5 text-gray-50 text-md h-10 w-full max-w-full md:max-w-3xl !outline-none md:w-[600px]"
				bind:value={filter}
			/>
			<button
				class="w-8 h-8 hover:cursor-pointer hover:bg-gray-500/30 rounded-md ml-2 ease-linear duration-75"
				on:click={() => (filter = '')}
			>
				<IoIosClose />
			</button>
			<button
				class="btn ml-4"
				on:click={() => {
					watchedList.set(new Set([]));
					window.location.reload();
				}}>CLEAR WATCHED</button
			>
			<button class="btn btn-bloc ml-2 hover:text-red-400" on:click={onModalOpen}>
				<div class="w-8 h-8">
					<MdDeleteForever />
				</div>
				DELETE SELECTED FILES
			</button>
		</div>
	</div>
</div>
<UserLink href={`/`} title={'BACK'} />
{#each filteredData || [] as vid (vid.id)}
	<ListFile data={vid} {onSelect} selected={selectedFiles.has(vid.id)} />
{/each}
