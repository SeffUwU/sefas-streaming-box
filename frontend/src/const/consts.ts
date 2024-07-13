import { TranscodedStatusEnum } from '../enums/enums';

export const statusColorMap = {
	[TranscodedStatusEnum.NOT_TRANSCODED]: 'border-l-white hover:border-l-white',
	[TranscodedStatusEnum.IN_PROGRESS]: 'border-l-orange-400 hover:border-l-orange-400',
	[TranscodedStatusEnum.TRANSCODED]: 'border-l-green-400 hover:border-l-green-400',
	[TranscodedStatusEnum.ERROR]: 'border-l-red-400 hover:border-l-red-400'
};
