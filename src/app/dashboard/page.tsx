import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TrendingUp, TrendingDown, MoreHorizontal } from "lucide-react";

import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { ProductDonutChart } from "@/components/dashboard/product-donut-chart";
import { TransactionBarChart } from "@/components/dashboard/transaction-bar-chart";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Welcome Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Welcome back, Andara</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Track ongoing transactions, manage your products and revenue.</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border rounded-full text-sm font-bold shadow-sm hover:bg-muted transition-colors whitespace-nowrap">
                        <div className="w-4 h-4 border-2 border-primary rounded-sm flex items-center justify-center">
                            <div className="w-1.5 h-0.5 bg-primary" />
                        </div>
                        Custom Filter
                    </button>
                </div>

                {/* Summary Metrics & Chart Grid */}
                <div className="grid grid-cols-12 gap-8">
                    {/* Left Column: Summary Metrics */}
                    <div className="col-span-12 lg:col-span-3 space-y-6">
                        {[
                            { title: "Monthly Revenue", value: "$ 388,680", trend: "+ 2.2%", trendType: "up", sub: "compare last month" },
                            { title: "Pending Transaction Amount", value: "$ 142,800", sub: "TRANSACTION MUST BE FOLLOWED UP IMMEDIATELY" },
                            { title: "Yearly Revenue", value: "$ 1,892,000", trend: "+ 1.2%", trendType: "up", sub: "compare last year" },
                        ].map((metric, i) => (
                            <Card key={i} className="border-none shadow-sm rounded-xl overflow-hidden group">
                                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest leading-none">{metric.title}</span>
                                    <span className="text-[10px] text-muted-foreground font-bold flex items-center gap-1 cursor-pointer hover:text-primary transition-colors">VIEW <MoreHorizontal className="w-3 h-3" /></span>
                                </CardHeader>
                                <CardContent className="pt-2">
                                    <div className="text-2xl font-bold mb-1.5 tracking-tight">{metric.value}</div>
                                    <div className="flex items-center gap-2 flex-wrap">
                                        {metric.trend && (
                                            <span className={cn(
                                                "text-[11px] font-bold px-2 py-0.5 rounded-full",
                                                metric.trendType === "up" ? "text-[#10B981] bg-[#10B981]/10" : "text-destructive bg-destructive/10"
                                            )}>
                                                {metric.trend}
                                            </span>
                                        )}
                                        <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight leading-none">{metric.sub}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        <Card className="border-none shadow-sm rounded-2xl p-6 bg-white">
                            <CardTitle className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-6">Product Information</CardTitle>
                            <div className="flex flex-col items-center">
                                <ProductDonutChart />
                                <div className="mt-8 grid grid-cols-1 gap-y-4 w-full">
                                    {[
                                        { label: "Product Sold", value: "32,120", color: "bg-primary" },
                                        { label: "Ready for Sale", value: "10,193", color: "bg-success" },
                                        { label: "Hold Instock", value: "44,650", color: "bg-amber-500" },
                                    ].map((p, i) => (
                                        <div key={i} className="flex items-center justify-between border-b border-muted pb-2 last:border-none">
                                            <div className="flex items-center gap-2">
                                                <span className={cn("w-2 h-2 rounded-full", p.color)} />
                                                <span className="text-[11px] text-muted-foreground uppercase font-bold tracking-tight">{p.label}</span>
                                            </div>
                                            <span className="text-[12px] font-bold tracking-tight">{p.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Right Column: Main Charts */}
                    <div className="col-span-12 lg:col-span-9 space-y-8">
                        <Card className="border-none shadow-sm rounded-2xl p-6">
                            <div className="flex justify-between items-center mb-4">
                                <CardTitle className="text-sm font-bold">Revenue Statistics</CardTitle>
                                <div className="flex items-center gap-4 text-[11px] font-bold text-muted-foreground">
                                    <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /> Revenue</span>
                                </div>
                            </div>
                            <RevenueChart />
                        </Card>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Card className="border-none shadow-sm rounded-2xl p-6">
                                <CardTitle className="text-sm font-bold mb-6">Top Customers Location</CardTitle>
                                <div className="space-y-6">
                                    <div className="mb-8">
                                        <div className="text-3xl font-extrabold tracking-tight">48,018</div>
                                        <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-1">TOTAL CUSTOMERS</div>
                                    </div>
                                    <div className="space-y-5">
                                        {[
                                            { country: "United State", count: "13,024", flag: "🇺🇸", percent: 45 },
                                            { country: "Canada", count: "11,058", flag: "🇨🇦", percent: 38 },
                                            { country: "Australia", count: "4,908", flag: "🇦🇺", percent: 17 },
                                        ].map((loc, i) => (
                                            <div key={i} className="flex items-center justify-between border-b pb-4 last:border-none last:pb-0">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-lg">{loc.flag}</span>
                                                    <span className="font-bold text-sm text-foreground">{loc.country}</span>
                                                </div>
                                                <div className="text-right">
                                                    <span className="font-bold text-sm">{loc.count}</span>
                                                    <span className="text-muted-foreground text-[11px] ml-1 font-medium">customers</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Card>

                            <Card className="border-none shadow-sm rounded-2xl p-6">
                                <CardTitle className="text-sm font-bold mb-6">Transaction v Product Sold</CardTitle>
                                <TransactionBarChart />
                            </Card>
                        </div>
                    </div>
                </div>

                {/* Transactions Table Section */}
                <Card className="border-none shadow-sm rounded-xl p-6">
                    <div className="flex justify-between items-center mb-8">
                        <CardTitle className="text-sm font-bold">Recent Transaction</CardTitle>
                        <button className="text-primary text-xs font-bold hover:underline transition-all">View All</button>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent border-muted">
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Transaction ID</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Customers</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Customer Type</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Quantity</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Shipping</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Nett Income</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { id: "TRC-86920044", customer: "Parisian Group", type: "Partner", qty: 200, country: "Australia", city: "Perth", income: "$ 42,650" },
                                { id: "TRC-37710362", customer: "Charlotte Edin", type: "New-comer", qty: 400, country: "Malaysia", city: "Kuala Lumpur", income: "$ 128,80" },
                                { id: "TRC-81953062", customer: "Prohaska Ltd", type: "New-comer", qty: 30, country: "Canada", city: "Toronto", income: "$ 10,680" },
                            ].map((tx, i) => (
                                <TableRow key={i} className="hover:bg-muted/30 border-muted">
                                    <TableCell className="text-[12px] font-bold">{tx.id}</TableCell>
                                    <TableCell className="text-[12px] font-medium">{tx.customer}</TableCell>
                                    <TableCell className="text-[12px]">
                                        <Badge variant="outline" className="rounded-full bg-secondary border-none text-[10px] px-3 font-semibold uppercase">{tx.type}</Badge>
                                    </TableCell>
                                    <TableCell className="text-[12px] font-bold">{tx.qty}</TableCell>
                                    <TableCell className="text-[12px]">
                                        <div className="flex flex-col">
                                            <span className="font-medium">{tx.city},</span>
                                            <span className="text-muted-foreground text-[11px]">{tx.country}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-[12px] font-bold">{tx.income}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
            </div>
        </DashboardLayout>
    );
}
