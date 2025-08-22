import { Column, Entity, OneToMany } from "typeorm";
import { GlobalEntity } from "./globle.entity";
import { Todo } from "./todo.entity";




@Entity("users")
export class User extends GlobalEntity {
    @Column ({type: "varchar"})
    firstName: string;

    @Column ({type: "varchar"})
    lastName: string;

    @Column ({type: "varchar", unique:true})
    email: string;

    @Column ({type: "varchar"})
    password: string;

    @OneToMany(()=>Todo,(todo)=> todo.user)
    todos: Todo[]
}