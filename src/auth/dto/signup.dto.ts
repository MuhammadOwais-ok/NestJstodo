import { IsNotEmpty, IsString, isString } from "class-validator";
import { LoginDto } from "./login.dto";






export class SignUpdto extends LoginDto {
    @IsString()
    @IsNotEmpty()
    firstName: string

    @IsString()
    @IsNotEmpty()
    lastName: string


}