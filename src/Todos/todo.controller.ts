import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { TodoDto } from "src/auth/dto/todo.dto";
import { TodoService, } from "./todo.service";



@Controller("todo")

export class TodoController {
    todoService: any;
    constructor(TodoService: TodoService) { }


    @Post("createTodo:id")
    async createTodo
        (@Param("userId") userId: Number,
            @Body() todoDto: TodoDto

        ) {

        return await this.todoService.createTodo(todoDto, userId)
    }



    @Get("getAllTodods:id")

    async getTodoByUser(@Param("userId") userId: Number) {
        return await this.todoService.getTodoByUser(userId)
    }




    @Put("updateTodo:id")
    async updateTodobyUser(@Param("userId") userId: Number,
        @Body() todoDto: TodoDto
    ) {
        return await this.todoService.updateTodobyUser(userId, todoDto)
    }






    @Delete("deleteTodo:id")
    async deleteTodoByUser
        (@Param("userID") userId: Number,
            @Body() todoDto: TodoDto
        ) {
        return await this, this.todoService.deleteTodoByUser(userId, todoDto)
    }
}


