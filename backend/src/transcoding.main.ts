import { bootstrap } from './boostrap';
import { TranscodingModule } from './transcoding/transcoding.module';
// have to divide into two separate modules to make it work properly
bootstrap(TranscodingModule, 8001, false);
