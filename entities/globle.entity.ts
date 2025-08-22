import { CreateDateColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";




export class GlobalEntity {
    @PrimaryGeneratedColumn()
    id: number

    @CreateDateColumn()
    createdAtL: Date
    
    @UpdateDateColumn()
    updateAt: Date
}
