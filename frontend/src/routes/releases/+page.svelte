<svelte:head>
	<title>Releases</title>
</svelte:head>

<h1 class="text-2xl">Releases</h1>
<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold text-white">July 13, 2024</p>
	<br />
	<ul>
		<li>
			- Checkmark now functions as a video selection of delete candidates. Deletion is now done
			through a dedicated "Delete selected" button.
		</li>
		<li>- Watched videos are now displayed as a different colored video in the list.</li>
		<li>- Watched video tracker has received a refactor which improved performance.</li>
	</ul>
</div>

<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold text-white">May 11, 2024</p>
	<br />
	<ul>
		<li>- Fixed filters being sorted case sensitive</li>
		<li>
			- Added the front-end tracker. (Checkmark on the episodes you already watched) This does not
			sync between browsers and is client only. The checkmark is set to true any time you click on
			the link.
		</li>
		<li>
			- Now using HTTP/2 for backend. This should improve stability and response times of
			uploading/streaming.
		</li>
		<li>
			- Queue manager for transcoding files now uses a separate thread, which should result in a
			more successful transcoding service when there are multiple users transcoding.
		</li>
	</ul>
</div>

<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold text-white">February 04, 2024</p>
	<br />
	<ul>
		<li>New features:</li>
		<li>
			- Now supporting multi file upload. So you can select all 12 episode of your favorite show,
			press upload and leave until its all finished!
		</li>
		<li>- Now have releases page :O?</li>
		<br />
		<li>Fixes:</li>
		<li>- make FAQ status notes more readable by adding gap between colored</li>
		<li>
			- Proper handling of refresh tokens. You should see a decrease of unauthorized error messages
		</li>
		<li>- fixed a bug of internal file upload/gathering that caused files become inaccessible.</li>
		<li>
			- fixed a bug that caused an error state, if the uploaded file is less than the uploaded chunk
			file (less than 10mb)
		</li>
		<li>
			- fixed a bug that caused an error state, if the uploaded file is less than the uploaded chunk
			file (less than 10mb)
		</li>
	</ul>
</div>

<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold text-white">Sometime-somewhen</p>
	<p class="text-xl font-bold">Released with login/upload/stream features.</p>
</div>
