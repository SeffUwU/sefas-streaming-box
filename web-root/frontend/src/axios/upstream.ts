import axios from 'axios';
import { PUBLIC_API_URL } from '$env/static/public';
import { browser } from '$app/environment';
import { get } from 'svelte/store';
import errorToast from '../toastHelpers/errorToast';
import { goto } from '$app/navigation';
import { jwt } from '../store/store';
import { onLogoutCleanup } from './onLogoutCleanup';

let token = get(jwt);
jwt?.subscribe((v) => (token = v));

export const APIClient = axios.create({
	baseURL: PUBLIC_API_URL,
	headers: {
		Authorization: !browser ? '' : `Bearer ${token}`
	}
});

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

const interceptor = APIClient.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response.status !== 401) {
			return Promise.reject(error);
		}
		APIClient.interceptors.response.eject(interceptor);

		APIClient.post('usr-auth/refresh-tkn', undefined, {
			withCredentials: true
		})
			.then((response) => {
				jwt?.set(response.data.accessToken);
				error.response.config.headers['Authorization'] = 'Bearer ' + response.data.accessToken;
				return axios(error.response.config);
			})
			.catch((error2) => {
				errorToast('Session invalid. Please re-login');
				onLogoutCleanup();
				return Promise.reject(error2);
			});
	}
);
