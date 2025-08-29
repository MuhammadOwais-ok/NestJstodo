import { Body, Controller, Post, Put } from "@nestjs/common";
import { UserService } from "./user.service";
import { LoginDto } from "src/auth/dto/login.dto";
import { SignUpdto } from "src/auth/dto/signup.dto";





@Controller("user")

export class UserControler {

    constructor(
        private readonly userService: UserService

    ){}

    @Post('/SignUp')

    async SignUp(
        @Body() dto: SignUpdto
    ){
        return await this.userService.createUser(dto)
    }
    



    @Post ('/logIn')
    async LogIn (
        @Body()dto: LoginDto
    ){
        return  await this.userService.loginUser(dto)
    }


  

    
    
}
