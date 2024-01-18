<script lang="ts">
	export let open: boolean = false;
	export let message: string;
	export let acceptBtnText: string = 'YES';
	export let cancelBtnText: string = 'CANCEL';
	export let onClose: () => void;
	export let onAccept: () => void;
</script>

{#if open}
	<div class="fixed w-full h-full top-0 left-0 backdrop-blur-sm"></div>
	<div class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
		<div class="bg-gray-700 min-h-32 md:w-[600px] rounded-md shadow-md p-2">
			<p class="text-xl text-center w-full mt-1">{message}</p>
			<div class="flex gap-6 justify-center mt-4">
				<button
					class="btn mr-4 text-xl font-extrabold flex !h-2 no-animation flex-1"
					on:click={onAccept}>{acceptBtnText}</button
				>
				<button
					class="btn mr-4 text-xl font-extrabold flex !h-2 no-animation flex-1"
					on:click={onClose}>{cancelBtnText}</button
				>
			</div>
		</div>
	</div>
{/if}
