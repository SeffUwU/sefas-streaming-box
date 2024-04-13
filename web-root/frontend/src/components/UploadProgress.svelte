<script lang="ts">
	export let completed: boolean = false;
	export let queued: boolean = true;
	export let value: number = 0;
	export let max: number = 0;
	export let name: string = '';
</script>

<div class="flex flex-col justify-center mb-2">
	<p class="w-full line-clamp-1 overflow-ellipsis">
		{name}
	</p>
	<progress
		class="progress w-full progress-primary transition-all ease-linear duration-75 upload-progress"
		value={queued ? 0 : completed ? 1 : value}
		max={queued ? 1 : completed ? 1 : max}
	></progress>
</div>

<style>
	.upload-progress::-webkit-progress-value {
		transition: all 0.2s linear;
	}
</style>
