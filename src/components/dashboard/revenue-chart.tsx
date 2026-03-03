"use client"

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    AreaChart,
} from "recharts"

const data = [
    { name: "JAN", value: 32000 },
    { name: "FEB", value: 45000 },
    { name: "MAR", value: 42000 },
    { name: "APR", value: 72000 },
    { name: "MAY", value: 68000 },
    { name: "JUN", value: 58000 },
    { name: "JUL", value: 90560 },
    { name: "OCT", value: 75000 },
    { name: "DEC", value: 110000 },
]

export function RevenueChart() {
    return (
        <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1E40AF" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#1E40AF" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fill: "#94a3b8", fontWeight: 600 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 10, fill: "#94a3b8", fontWeight: 600 }}
                        tickFormatter={(value) => `$ ${value / 1000}k`}
                    />
                    <Tooltip
                        contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" }}
                    />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#1E40AF"
                        strokeWidth={4}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}
