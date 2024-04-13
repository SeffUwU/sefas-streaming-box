<script lang="ts">
	import { statusColorMap } from '../../const/consts';
	import { TranscodedStatusEnum } from '../../enums/enums';
</script>

<svelte:head>
	<title>F.A.Q</title>
</svelte:head>

<h1 class="text-2xl">F.A.Q</h1>

<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold">Q: How to get a streamable link?</p>
	<p class="text-xl font-bold">
		A: Click on the name of the file, which will cause the link to be copied into your clipboard.
	</p>
</div>

<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold">Q: Can quest users watch videos?</p>
	<p class="text-xl font-bold">
		A: As long as the quest user has enabled "Allow untrusted URLs" option in the menu, and the file
		that is streamed is encoded correctly, they should have 0 issues.
	</p>
</div>

<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold">Q: What is transcoding?</p>
	<p class="text-xl font-bold">
		A: This is a process of converting a video file from one encoding format to another in order to
		increase the number of compatible target devices a media file can be played on. In other words,
		upload any video file and be able to stream it on PC and Quest.
	</p>
</div>

<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold">Q: What are these circles next to videos?</p>
	<p class="text-xl font-bold">A: Status is color, where:</p>
	<li class="mt-2 text-xl flex items-center">
		<div
			class={`p-1.5 ${
				statusColorMap[TranscodedStatusEnum.NOT_TRANSCODED]
			} border-2 border-gray-100 rounded-full p-2 mr-2`}
		></div>
		<span>Not transcoded, and not guaranteed to be streamable on PC and Quest</span>
	</li>
	<li class="mt-2 text-xl flex items-center">
		<div
			class={`p-1.5 ${
				statusColorMap[TranscodedStatusEnum.IN_PROGRESS]
			} border-2 border-gray-100 rounded-full  p-2 mr-2`}
		></div>
		Transcoding in progress. Big or poorly encoded files may take longer to transcode. Expect files of
		1gb to be transcoded in 10-15 minutes. (May be longer if there are other people transcoding at the
		same time)
	</li>
	<li class="mt-2 text-xl flex items-center">
		<div
			class={`p-1.5 ${
				statusColorMap[TranscodedStatusEnum.TRANSCODED]
			} border-2 border-gray-100 rounded-full  p-2 mr-2`}
		></div>
		Transcoded. Video is expected to work on PC and Quest. (If not, the sent file may be corrupted. Try
		uploading a different file, or report)
	</li>
	<li class="mt-2 text-xl flex items-center">
		<div
			class={`p-1.5 ${
				statusColorMap[TranscodedStatusEnum.ERROR]
			} border-2 border-gray-100 rounded-full  p-2 mr-2`}
		></div>
		Transcoding failed for this video. This may happen due to incorrectly encoded or corrupted file.
		For more information about the error contact Me.
	</li>
</div>

<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold">
		Q: Why does it take so long to transcode (convert my file to streamable file)?:
	</p>
	<p class="text-xl font-bold">
		A: Currently, to reduce CPU load, files are transcoded in a queue one at a time. Big, or poorly
		encoded files take longer to transcode and may hold the queue longer. Usually, if no one is
		holding up the queue, 1gb files are transcoded within 10-15 minutes.
	</p>
</div>

<div class="bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold">Q: What is the maximum upload size of the video?</p>
	<p class="text-xl font-bold">A: Maximum size of media is 5gb.</p>
</div>

<div class="w-full bg-gray-700 rounded-md p-2 mt-4">
	<p class="text-xl font-bold">Q: Does transcoding reduce visual quality?</p>
	<p class="text-xl font-bold">
		A: Finished transcoded videos have lowered bitrate to reduce size and reduce load on the server.
	</p>
</div>
