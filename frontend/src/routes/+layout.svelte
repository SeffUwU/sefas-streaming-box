<script>
	import '../app.css';
</script>

<div
	class="w-full h-16 bg-gray-50 border-b border-solid border-gray-200 flex items-center justify-between"
>
	<h1 class="text-3xl tracking-tight font-semibold ml-2">Sefa's streaming box</h1>
	<a
		class="text-3xl tracking-tight font-semibold mr-10 no-underline bg-green-600 px-4 py-1 rounded-md text-white shadow-lg"
		href="/api/docs">API</a
	>
</div>
<div class="px-2">
	<slot />
</div>
