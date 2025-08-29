import { HttpException, HttpStatus, Injectable, InternalServerErrorException, Req } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Todo } from "entities/todo.entity";
import { User } from "entities/user.entity";
import { todo } from "node:test";

import { TodoDto } from "src/auth/dto/todo.dto";

import { Repository } from "typeorm";



@Injectable()
export class TodoService {
    constructor(
        @InjectRepository(Todo)
        private readonly todoRepo: Repository<Todo>,
  
        @InjectRepository(User) 
        private readonly userRepo: Repository<User>


    ) { }
    async createTodo({ title, description }: TodoDto, userId: number){
        try {


            if (!title) {
                throw new HttpException("title is required", HttpStatus.BAD_REQUEST)

            }  

            if (!description) {
                throw new HttpException("description is required", HttpStatus.BAD_REQUEST)

            }

            const user = await this.userRepo.findOne({where:{id:userId}})
              
            
          
            

            if (!user) {
                throw new HttpException("User Not Found", HttpStatus.NOT_FOUND)

            }

            const newTOdo = this.todoRepo.create({
                title,
                description,
                user
                
            });
          
           

            const saveTodo = await this.todoRepo.save(newTOdo)
            
            

            return {
                message: "Todo created successfully",
                todo:saveTodo
               
            }

        } catch (error) {
            throw new InternalServerErrorException("Could not Create Todo")

        }
    }


    async getAllTodos(userId?: number): Promise<TodoDto[]> {
        return this.todoRepo.find({
            where: { user: { id: userId } },
            relations: ["user"]
        })
    }


        async updateTodo(
        todoId: number,
        dto: TodoDto
    ): Promise<{ message: string; todo: Todo }> {
        const { title, description } = dto


        const todo = await this.todoRepo.findOne({ where: { id: todoId } })

        if (!todo) {
            throw new HttpException("Todo not Found ", HttpStatus.NOT_FOUND)

        }
        if (title) todo.title = title
        if (description) todo.description = description


        const updateTodo = await this.todoRepo.save(todo)

        return {
            message: " Todo Updated Successfully",
            todo: updateTodo
        }



    }


    async deleteTodo(todoId: number) {
        const todo = await this.todoRepo.findOne({
            where: { id: todoId }
        })

        if (!todo) {
            throw new HttpException("Todo Not Found", HttpStatus.NOT_FOUND)

        }

        await this.todoRepo.remove(todo)


        return {
            message: "todo deleted successfully"
        }
    }




}




