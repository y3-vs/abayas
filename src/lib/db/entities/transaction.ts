import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm"

@Entity("transactions")
export class Transaction {
    @PrimaryColumn()
    id!: string

    @Column()
    customerName!: string

    @Column()
    customerType!: string

    @Column()
    quantity!: number

    @Column()
    city!: string

    @Column()
    country!: string

    @Column({ type: "decimal", precision: 12, scale: 2 })
    nettIncome!: number

    @Column({ default: "completed" })
    status!: string

    @CreateDateColumn()
    createdAt!: Date

    @UpdateDateColumn()
    updatedAt!: Date
}
