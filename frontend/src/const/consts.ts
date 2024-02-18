import { TranscodedStatusEnum } from '../enums/enums';

export const statusColorMap = {
	[TranscodedStatusEnum.NOT_TRANSCODED]: 'bg-white',
	[TranscodedStatusEnum.IN_PROGRESS]: 'bg-orange-400',
	[TranscodedStatusEnum.TRANSCODED]: 'bg-green-400',
	[TranscodedStatusEnum.ERROR]: 'bg-red-400'
};
