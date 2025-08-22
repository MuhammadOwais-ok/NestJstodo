import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, isNotEmpty, IsString, isString } from "class-validator";
import { title } from "process";






export class TodoDto {
    @ApiProperty({title: "this is my todo"})
    @IsNotEmpty()
    @IsNotEmpty()
    title: string

    @ApiProperty({description: "this is my description"} )
    @IsNotEmpty()
    @IsString()
    description: string


}