import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { GlobalEntity } from "./globle.entity";
import { User } from "./user.entity";





@Entity("todo")

export class Todo extends GlobalEntity {
    @Column()
    title: string

    @Column({ length: 500, })
    description: string
    

    @Column()
    createdAt: Date;


    @ManyToOne(() => User, (user) => user.todos, { cascade: true, onDelete: "CASCADE" })
    user: User
}


    