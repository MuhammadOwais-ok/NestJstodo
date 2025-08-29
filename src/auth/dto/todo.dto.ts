import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString} from "class-validator";







export class TodoDto {
    @ApiProperty({title: "this is my todo"})
    @IsNotEmpty()
    @IsNotEmpty()
    title: string

    @ApiProperty({description: "this is my description"} )
    @IsNotEmpty()
    @IsString()
    description: string


    // @ApiProperty()
    // @IsNumber()
    // @IsNotEmpty()
    // userId: number

    
}