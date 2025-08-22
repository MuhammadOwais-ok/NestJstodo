import { Column, Entity, ManyToOne } from "typeorm";
import { GlobalEntity } from "./globle.entity";
import { User } from "./user.entity";





@Entity ("todo")

export class Todo extends GlobalEntity {
    @Column({type:"varchar"})
    title: string

    @Column({type:"varchar",length: 500})
    description: string

    @ManyToOne(()=>User,(user)=> user.todos,{cascade: true , onDelete: "CASCADE"})
        user: User
}
