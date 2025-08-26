import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostgreSQLConfig } from './module/database/database.config';
import { ConfigModule } from '@nestjs/config';
import { TodoModule } from './Todos/todo.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtService } from '@nestjs/jwt';

import { UserControler } from './Users/user.controller';
import { UserModule } from './Users/user.module';



@Module({
  imports: [TypeOrmModule.forRootAsync(PostgreSQLConfig),
  ConfigModule.forRoot({ isGlobal: true }),
  TodoModule,
  UserModule,
  JwtModule.register({
    secret: process.env.JWT_SECRETKEY || "secret Key",
    signOptions: { expiresIn: "1h" }
  })
  ],
  providers: [JwtService],
  controllers: [UserControler],
  exports: []


})

export class AppModule { } 
