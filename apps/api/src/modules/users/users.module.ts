import { Global, Module } from '@nestjs/common';

import { UsersService } from './services/users.service';

@Global()
@Module({
    providers: [UsersService],
    exports: [UsersService],
})
export class UsersModule { }