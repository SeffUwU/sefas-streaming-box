import axios from 'axios';
import { PUBLIC_API_URL } from '$env/static/public';
import { browser } from '$app/environment';
import { toast } from '@zerodevx/svelte-toast';
import { jwt, onLogoutCleanup } from '../store/store';
import { get } from 'svelte/store';
import errorToast from '../toastHelpers/errorToast';
let token = get(jwt);
jwt.subscribe((v) => (token = v));

export const APIClient = axios.create({
	baseURL: PUBLIC_API_URL,
	headers: {
		Authorization: !browser ? '' : `Bearer ${token}`
	}
});

async function refreshTokenFn() {
	try {
		const refresh = await APIClient.post('usr-auth/refresh-tkn', undefined, {
			withCredentials: true
		});
		const { accessToken } = refresh.data;

		jwt.set(accessToken);
	} catch (err) {
		errorToast('Error fetching access token');
	}
}

if (!token) {
	refreshTokenFn();
}

APIClient.interceptors.request.use(
	function (config) {
		if (!browser) return config;

		if (token) {
			config.headers['Authorization'] = `Bearer ${token}`;
		}

		return config;
	},
	function (error) {
		return Promise.reject(error);
	}
);

APIClient.interceptors.response.use(
	(response) => {
		return response;
	},
	async (error) => {
		if (token && error?.response?.data.statusCode === 401) {
			onLogoutCleanup();

			refreshTokenFn();

			return error;
		}
		errorToast(error?.response?.data?.message);

		return error;
	}
);
