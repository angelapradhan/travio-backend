import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module.js';


@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/my_sprint_db'),
    UsersModule,
  ],
})
export class AppModule {}