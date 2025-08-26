import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { TodoDto } from "src/auth/dto/todo.dto";
import { TodoService, } from "./todo.service";



@Controller("todo")

export class TodoController {

    constructor(
        private readonly todoService: TodoService
    ) { }


    @Post("createTodo")
    async createTodo
        (
            @Body() dto: TodoDto,
            // @Param("userId") userId: number
        ) {
      

        return await this.todoService.createTodo(dto)
    }



    @Get("getAllTodods")

    async getTodoByUser() {
        return await this.todoService.getAllTodos()
    }




    @Put("updateTodo:todoId")
    async updateTodobyUser(@Param("todoId") todoId: number,
        @Body() todoDto: TodoDto
    ) {
        return await this.todoService.updateTodo(todoId, todoDto)
    }






    @Delete("deleteTodo:todoId")
    async deleteTodoByUser
        (@Param("todoId") todoId: number,

        ) {
        return await this.todoService.deleteTodo(todoId)
    }
}


