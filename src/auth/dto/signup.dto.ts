import { IsBooleanString, IsNotEmpty, IsString, isString } from "class-validator";
import { LoginDto } from "./login.dto";
import { ApiProperty } from "@nestjs/swagger";






export class SignUpdto extends LoginDto {
    @ApiProperty({example:"firstName"})
    
    @IsString()
    @IsNotEmpty()
    firstName: string



    @ApiProperty({example:"lastname"})
    @IsString()
    @IsNotEmpty()
    lastName: string





}