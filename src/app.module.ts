import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostgreSQLConfig } from './module/database/database.config';
import { ConfigModule } from '@nestjs/config';
import { TodoModule } from './Todos/todo.module';



@Module({
  imports: [TypeOrmModule.forRootAsync(PostgreSQLConfig),
            ConfigModule.forRoot({ isGlobal: true }),
            
            TodoModule
  ]


})

export class AppModule { } 
