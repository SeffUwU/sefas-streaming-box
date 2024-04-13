import { jwt, userData, videoList } from '../store/store';
import { APIClient } from './upstream';
import { goto } from '$app/navigation';

export async function onLogoutCleanup() {
	await APIClient.get('usr-auth/log-out');
	jwt.set(null);
	userData.set(null);
	videoList.set(null);
	goto('/user/login');
}
