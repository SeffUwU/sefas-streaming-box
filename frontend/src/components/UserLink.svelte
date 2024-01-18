<script lang="ts">
	export let href: string;
	export let title: string;
</script>

<div class="flex overflow-hidden">
	<a
		class="btn flex-1 mt-2 text-md md:text-xl text-left justify-start overflow-ellipsis line-clamp-1 whitespace-nowrap flex flex-nowrap no-animation w-full"
		{href}
	>
		{title}
	</a>
</div>
