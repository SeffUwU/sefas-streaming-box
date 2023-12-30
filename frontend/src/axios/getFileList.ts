import { fileList } from '../store/store';
import type { BaseFile, ExtendedFile } from '../types';
import { APIClient } from './upstream';

export async function getFileList() {
	const request = await APIClient.get<(BaseFile | ExtendedFile)[]>('/files/list').catch((error) => {
		return error;
	});
	if (request.status === 200) {
		fileList.update(() => request.data.sort(({ children }: any) => (children ? -1 : 1)));
		return;
	}
}
