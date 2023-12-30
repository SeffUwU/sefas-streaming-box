import { writable, type Writable } from 'svelte/store';
import { type BaseFile, type ExtendedFile } from '../../../backend/src/files/types/types';
import { browser } from '$app/environment';
import { getFileList } from '../axios/getFileList';
import axios from 'axios';

export const fileList: Writable<(BaseFile | ExtendedFile)[]> = writable([]);
getFileList();

let timer: NodeJS.Timeout;

const debounce = (cb: any, t: number) => {
	clearTimeout(timer);
	timer = setTimeout(cb, t);
};

const storedAPiKey = !browser ? '' : localStorage.getItem('token');
export const apiKey: Writable<string> = writable(storedAPiKey || '');

apiKey.subscribe((newToken) => {
	if (!browser) return;
	localStorage.setItem('token', newToken);
	debounce(getFileList, 750);
});
