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
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { MoreHorizontal, FileDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ReportsPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Deep dive into your financial performance.</p>
                    </div>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-full text-sm font-bold shadow-md hover:bg-primary/90 transition-all">
                        <FileDown className="w-4 h-4" />
                        Export All
                    </button>
                </div>

                {/* Financial Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Gross Margin", value: "64.8%", trend: "+ 4.2%", sub: "from last month" },
                        { title: "Return on Investment (ROI)", value: "18.2x", trend: "+ 1.8x", sub: "from last quarter" },
                        { title: "Customer Acquisition Cost", value: "$ 42.50", trend: "+ 2.1%", trendType: "down", sub: "higher than average" },
                    ].map((metric, i) => (
                        <Card key={i} className="border-none shadow-sm rounded-2xl p-6">
                            <CardHeader className="flex flex-row items-center justify-between pb-2 p-0 space-y-0">
                                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{metric.title}</span>
                                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center">
                                    <div className="w-4 h-4 rounded-full border-2 border-primary/20" />
                                </div>
                            </CardHeader>
                            <CardContent className="p-0 pt-4">
                                <div className="text-3xl font-extrabold tracking-tight mb-2">{metric.value}</div>
                                <div className="flex items-center gap-2">
                                    <span className={cn(
                                        "text-[11px] font-bold px-2 py-0.5 rounded-full",
                                        metric.trendType === "down" ? "text-destructive bg-destructive/10" : "text-[#10B981] bg-[#10B981]/10"
                                    )}>
                                        {metric.trend}
                                    </span>
                                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">{metric.sub}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Charts & Reports List Grid */}
                <div className="grid grid-cols-12 gap-8">
                    <Card className="col-span-12 lg:col-span-8 border-none shadow-sm rounded-2xl p-8">
                        <div className="flex justify-between items-center mb-8">
                            <CardTitle className="text-sm font-bold">Performance Analytics</CardTitle>
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-2 text-[11px] font-bold text-muted-foreground">
                                    <span className="w-2 h-2 rounded-full bg-primary" /> Revenue
                                </span>
                                <span className="flex items-center gap-2 text-[11px] font-bold text-muted-foreground">
                                    <span className="w-2 h-2 rounded-full bg-destructive" /> Expenses
                                </span>
                            </div>
                        </div>
                        <RevenueChart />
                    </Card>

                    <Card className="col-span-12 lg:col-span-4 border-none shadow-sm rounded-2xl p-8">
                        <div className="flex justify-between items-center mb-8">
                            <CardTitle className="text-sm font-bold">Generated Reports</CardTitle>
                            <button className="text-primary text-[11px] font-bold hover:underline">View Archive</button>
                        </div>
                        <div className="space-y-6">
                            {[
                                { name: "Q3 Financial Statement", type: "PDF", size: "2.4 MB", date: "Oct 12, 2023" },
                                { name: "Sales Performance", type: "XLSX", size: "850 KB", date: "Oct 10, 2023" },
                                { name: "September Monthly", type: "PDF", size: "1.1 MB", date: "Oct 01, 2023" },
                                { name: "Customer Segments", type: "PPTX", size: "5.6 MB", date: "Sep 26, 2023" },
                            ].map((report, i) => (
                                <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-muted/50 p-2 -m-2 rounded-xl transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-[10px] font-black text-muted-foreground group-hover:bg-primary group-hover:text-white transition-all">
                                            {report.type}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[13px] font-bold text-foreground tracking-tight">{report.name}</span>
                                            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">{report.type} • {report.size} • {report.date}</span>
                                        </div>
                                    </div>
                                    <FileDown className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-all" />
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Detailed Table */}
                <Card className="border-none shadow-sm rounded-2xl p-8">
                    <div className="flex justify-between items-center mb-8">
                        <CardTitle className="text-sm font-bold">Detailed Revenue Breakdown</CardTitle>
                        <button className="text-primary text-[11px] font-bold border border-primary/20 px-4 py-1.5 rounded-full hover:bg-primary/5 transition-all">Download CSV</button>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent border-muted">
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Category</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Region</TableHead>
                                <TableHead className="text-[11px) font-bold text-muted-foreground uppercase tracking-widest">Orders</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Gross Revenue</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Growth (YoY)</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Net Profit</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { cat: "Electronics", region: "North America", orders: "1,240", rev: "$ 142,000", growth: "+ 12.8%", profit: "$ 38,200" },
                                { cat: "Fashion", region: "Europe", orders: "3,105", rev: "$ 58,450", growth: "+ 5.2%", profit: "$ 22,100" },
                                { cat: "Home & Living", region: "Asia Pacific", orders: "890", rev: "$ 45,200", growth: "+ 2.1%", profit: "$ 8,450" },
                                { cat: "Accessories", region: "Global", orders: "5,420", rev: "$ 210,500", growth: "+ 19.6%", profit: "$ 65,000" },
                            ].map((row, i) => (
                                <TableRow key={i} className="hover:bg-muted/30 border-muted">
                                    <TableCell className="text-[13px] font-bold">{row.cat}</TableCell>
                                    <TableCell className="text-[12px] font-medium text-muted-foreground">{row.region}</TableCell>
                                    <TableCell className="text-[12px] font-bold">{row.orders}</TableCell>
                                    <TableCell className="text-[12px] font-bold">{row.rev}</TableCell>
                                    <TableCell>
                                        <span className="text-[11px] font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded-full">{row.growth}</span>
                                    </TableCell>
                                    <TableCell className="text-[12px] font-bold text-primary">{row.profit}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
            </div>
        </DashboardLayout>
    );
}

