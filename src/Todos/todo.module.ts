import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Todo } from "entities/todo.entity";
import { TodoController } from "./todo.controller";
import { TodoService } from "./todo.service";
import { User } from "entities/user.entity";
import { JwtService } from "@nestjs/jwt";






@Module({
    imports: [TypeOrmModule.forFeature([Todo, User])],
    controllers: [TodoController],
    providers: [TodoService,JwtService], 
    exports: [TodoService]

})
export class TodoModule { }
