"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

const data = [
    { name: "Product Sold", value: 32120, color: "#1E40AF" },
    { name: "Ready for Sale", value: 10193, color: "#10B981" },
    { name: "Hold Instock", value: 44650, color: "#F59E0B" },
]

export function ProductDonutChart() {
    return (
        <div className="h-[180px] w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={0}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Total</span>
                <span className="text-xl font-bold">86,963</span>
            </div>
        </div>
    )
}
