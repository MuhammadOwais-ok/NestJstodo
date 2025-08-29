import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsLowercase, IsNotEmpty, IsString } from "class-validator";




export class LoginDto {
    @ApiProperty({example: "test123@gmail.com"})
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @IsLowercase()
    email: string

    @ApiProperty({example: "12345"})
    @IsString()
    @IsNotEmpty()
    password: string
}