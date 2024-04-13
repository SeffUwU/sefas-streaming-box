import { toast } from '@zerodevx/svelte-toast';

export default function errorToast(msg: string) {
	toast.push(msg, {
		dismissable: true,
		theme: {
			'--toastColor': 'white',
			'--toastBackground': '#f07171',
			'--toastBarBackground': '#f8fafc'
		}
	});
}
