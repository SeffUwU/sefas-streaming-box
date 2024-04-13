import { videoList } from '../store/store';
import type { BaseFile, ExtendedFile } from '../types';
import { APIClient } from './upstream';

export async function getFileList() {
	const request = await APIClient.get<(BaseFile | ExtendedFile)[]>('/upl/all').catch((error) => {
		return error;
	});
	if (request.status === 200) {
		videoList.set(request.data);
		return;
	}
}
