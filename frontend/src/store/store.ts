import { writable, type Writable } from 'svelte/store';
import { type BaseFile, type ExtendedFile } from '../../../backend/src/files/types/types';
import { APIClient } from '../axios/upstream';

export const fileList: Writable<(BaseFile | ExtendedFile)[]> = writable([]);

const { data } = await APIClient.get('/files/list');
fileList.update(() => data.sort(({ children }: any) => (children ? -1 : 1)));
