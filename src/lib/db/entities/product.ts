import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm"

@Entity("products")
export class Product {
    @PrimaryGeneratedColumn("uuid")
    id!: string

    @Column()
    name!: string

    @Column()
    category!: string

    @Column({ type: "decimal", precision: 10, scale: 2 })
    price!: number

    @Column()
    stock!: number

    @Column({ default: 0 })
    soldCount!: number

    @Column({ default: "active" })
    status!: string

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date
}
