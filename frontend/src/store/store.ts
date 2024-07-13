import type { UploadedVideo, TokenPayloadType } from '../$types/types';
import {
	createIndexedDBStorage,
	persist,
	persistBrowserSession
} from '@macfja/svelte-persistent-store';
import { toast } from '@zerodevx/svelte-toast';
import { writable, type Writable } from 'svelte/store';
// cleanup toasts;
toast.pop(0);

export const videoList: Writable<{ [key: string]: UploadedVideo[] } | null> = writable(null);

export const jwt = persist(writable<string | null>(null), createIndexedDBStorage(), 'jwt');
export const userData = persistBrowserSession<TokenPayloadType | null>(writable(null), 'userData');
export const transcodingQueueLength = writable(0);
export const watchedList = persist(
	writable<Set<string> | null>(null),
	createIndexedDBStorage(),
	'watchedSet'
);
