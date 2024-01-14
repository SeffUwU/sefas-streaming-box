import { writable, type Writable } from 'svelte/store';
import { type BaseFile, type ExtendedFile } from '../../../backend/src/files/types/types';
import { type TokenPayloadType } from '../../../backend/src/decorators/types/tokenPayload.type';
import { getFileList } from '../axios/getFileList';
import {
	createIndexedDBStorage,
	persist,
	persistBrowserSession
} from '@macfja/svelte-persistent-store';
import { toast } from '@zerodevx/svelte-toast';
// cleanup toasts;
toast.pop(0);

export const fileList: Writable<(BaseFile | ExtendedFile)[]> = writable([]);

export const jwt = persist(writable<string | null>(null), createIndexedDBStorage(), 'jwt');
export const userData = persistBrowserSession<TokenPayloadType | null>(writable(null), 'userData');

export function onLogoutCleanup() {
	jwt.set(null);
	userData.set(null);
}
