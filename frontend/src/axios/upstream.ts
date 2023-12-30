import axios from 'axios';
import { PUBLIC_API_URL } from '$env/static/public';
import { browser } from '$app/environment';
import { toast } from '@zerodevx/svelte-toast';

export const APIClient = axios.create({
	baseURL: PUBLIC_API_URL,
	headers: {
		Authorization: ''
	}
});

APIClient.interceptors.request.use(
	function (config) {
		if (!browser) return config;
		const token = localStorage.getItem('token');
		if (token) {
			config.headers['Authorization'] = token;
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
	(error) => {
		toast.push(error?.response?.data?.message, {
			dismissable: true,
			theme: {
				'--toastColor': '#f8fafc',
				'--toastBackground': '#f87171',
				'--toastBarBackground': '#f8fafc'
			}
		});
		return error;
	}
);
