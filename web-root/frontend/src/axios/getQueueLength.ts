import { transcodingQueueLength } from '../store/store';
import { APIClient } from './upstream';

export function updateQueueLength() {
	APIClient?.get('transcode/queue-length')
		.then(({ data }) => transcodingQueueLength.set(data))
		.catch(() => null);
}
