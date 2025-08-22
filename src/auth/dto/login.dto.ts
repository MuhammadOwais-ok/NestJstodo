import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";




export class LoginDto {
    @ApiProperty({example: "test123@gmail.com"})
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    email: string

    @ApiProperty({example: "1234adasf@"})
    @IsString()
    @IsNotEmpty()
    password: string
}