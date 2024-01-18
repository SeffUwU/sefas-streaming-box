import type { UploadedVideo } from '@/types/types';
import {
	createIndexedDBStorage,
	persist,
	persistBrowserSession
} from '@macfja/svelte-persistent-store';
import { toast } from '@zerodevx/svelte-toast';
import { writable, type Writable } from 'svelte/store';
import { type TokenPayloadType } from '../../../backend/src/decorators/types/tokenPayload.type';
// cleanup toasts;
toast.pop(0);

export const videoList: Writable<{ [key: string]: UploadedVideo[] } | null> = writable(null);

export const jwt = persist(writable<string | null>(null), createIndexedDBStorage(), 'jwt');
export const userData = persistBrowserSession<TokenPayloadType | null>(writable(null), 'userData');
export const transcodingQueueLength = writable(0);

export function onLogoutCleanup() {
	jwt.update(() => null);
	userData.update(() => null);
	videoList.update(() => null);
}
