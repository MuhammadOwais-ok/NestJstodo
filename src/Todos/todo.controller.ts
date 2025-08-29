import { Body, Controller, Delete, Get, Param, Post, Put, Request, UseGuards } from "@nestjs/common";
import { TodoDto } from "src/auth/dto/todo.dto";
import { TodoService, } from "./todo.service";
import { JwtAuthGuard } from "src/auth/jwt.authguard";



@Controller("todo")

export class TodoController {

    constructor(
        private readonly todoService: TodoService
    ) { }

    @UseGuards(JwtAuthGuard)
    @Post("createTodo")
    async createTodo(@Body() dto: TodoDto, @Request() req)   
    {
        const userId: number = req.user.id; 
        return await this.todoService.createTodo(dto, userId);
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


