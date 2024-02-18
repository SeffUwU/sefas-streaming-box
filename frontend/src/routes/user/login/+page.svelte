<script lang="ts">
	import { goto } from '$app/navigation';
	import { toast } from '@zerodevx/svelte-toast';
	import { APIClient } from '../../../axios/upstream';
	import { jwt } from '../../../store/store';
	let handle = '';
	let accessKey = '';
	async function handleLogin(e: any) {
		e.preventDefault();
		const response = await APIClient.post<{ accessToken: string }>(
			'/usr-auth/log-in',
			{
				handle,
				accessKey
			},
			{ withCredentials: true }
		);
		toast.push('Successfully logged in.', { duration: 600 });
		jwt.set(response.data.accessToken);

		goto('/');
	}
</script>

<svelte:head>
	<title>Login</title>
</svelte:head>

<div class="bg-primary/5 border border-primary/50 w-96 ml-4 mt-4 rounded-sm p-2">
	<form>
		<label class="form-control w-full">
			<div class="label">
				<span class="label-text">Handle:</span>
			</div>
			<!-- svelte-ignore a11y-autofocus -->
			<input
				id="apiKey"
				class="input input-bordered input-primary bg-primary/5 text-gray-50 text-md h-10 w-full max-w-full !outline-none"
				name="username"
				placeholder="handle"
				bind:value={handle}
				autofocus
			/>
		</label>
		<label class="form-control w-full">
			<div class="label">
				<span class="label-text">Access key:</span>
			</div>
			<input
				id="apiKey"
				class="input input-bordered input-primary bg-primary/5 text-gray-50 text-md h-10 w-full max-w-full !outline-none"
				placeholder="accessKey"
				name="password"
				type="password"
				bind:value={accessKey}
			/>
		</label>
		<button class="btn btn-outline mt-8 p-1 w-full min-h-8" on:click={handleLogin}>LOG IN</button>
		<img
			src="/pics/no_creds_message.png"
			alt="no creds? then you shouldn't be here!"
			class="mt-6"
		/>
	</form>
</div>
