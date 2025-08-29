import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Todo } from "entities/todo.entity";
import { TodoController } from "./todo.controller";
import { TodoService } from "./todo.service";
import { User } from "entities/user.entity";






@Module({
    imports: [TypeOrmModule.forFeature([Todo, User])],
    controllers: [TodoController],
    providers: [TodoService], 
    exports: [TodoService]

})
export class TodoModule { }
