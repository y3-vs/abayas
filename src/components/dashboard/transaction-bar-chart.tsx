"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
    { name: "Jan", transactions: 400, sold: 240 },
    { name: "Feb", transactions: 300, sold: 139 },
    { name: "Mar", transactions: 200, sold: 980 },
    { name: "Apr", transactions: 278, sold: 390 },
    { name: "May", transactions: 189, sold: 480 },
    { name: "Jun", transactions: 239, sold: 380 },
    { name: "Jul", transactions: 349, sold: 430 },
]

export function TransactionBarChart() {
    return (
        <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fill: "#94a3b8" }}
                    />
                    <YAxis hide />
                    <Tooltip
                        cursor={{ fill: "transparent" }}
                        contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" }}
                    />
                    <Bar dataKey="transactions" fill="#1E40AF" radius={[4, 4, 0, 0]} barSize={8} />
                    <Bar dataKey="sold" fill="#93C5FD" radius={[4, 4, 0, 0]} barSize={8} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
