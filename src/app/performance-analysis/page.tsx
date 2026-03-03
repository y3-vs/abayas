import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { ProductDonutChart } from "@/components/dashboard/product-donut-chart";
import { Calendar, Filter, Download, ArrowUpRight, ArrowDownRight, Target, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PerformanceAnalysisPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Performance Deep-Dive</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Advanced metrics and comparative analysis.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="rounded-full font-bold border-muted">
                            <Calendar className="w-4 h-4 mr-2" /> Last 30 Days
                        </Button>
                        <Button className="rounded-full font-bold bg-primary hover:bg-primary/90 text-white px-6">
                            <Download className="w-4 h-4 mr-2" /> PDF Report
                        </Button>
                    </div>
                </div>

                {/* High-level KPIs */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: "Net Profit Margin", value: "24.2%", trend: "+ 1.5%", icon: Target, color: "bg-primary" },
                        { label: "Conversion Rate", value: "4.82%", trend: "- 0.4%", icon: Zap, color: "bg-amber-500", trendType: "down" },
                        { label: "Avg. Order Value", value: "$ 158.20", trend: "+ 12.0%", icon: ArrowUpRight, color: "bg-[#10B981]" },
                        { label: "Customer LTV", value: "$ 2,450", trend: "+ 5.2%", icon: ArrowUpRight, color: "bg-primary" },
                    ].map((kpi, i) => (
                        <Card key={i} className="border-none shadow-sm rounded-2xl p-6 overflow-hidden relative">
                            <div className="relative z-10">
                                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{kpi.label}</div>
                                <div className="text-2xl font-black mb-2">{kpi.value}</div>
                                <div className={cn("text-[11px] font-bold flex items-center gap-1", kpi.trendType === "down" ? "text-destructive" : "text-[#10B981]")}>
                                    {kpi.trendType === "down" ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                                    {kpi.trend} <span className="text-muted-foreground ml-1">vs last period</span>
                                </div>
                            </div>
                            <div className={cn("absolute right-[-10px] bottom-[-10px] w-24 h-24 opacity-5 rounded-full flex items-center justify-center", kpi.color)}>
                                <kpi.icon className="w-12 h-12" />
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Main Charts Deep-Dive */}
                <div className="grid grid-cols-12 gap-8">
                    <Card className="col-span-12 lg:col-span-8 border-none shadow-sm rounded-3xl p-8">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <CardTitle className="text-sm font-bold">Sales Growth Analysis</CardTitle>
                                <p className="text-[11px] text-muted-foreground font-bold uppercase mt-1">Comparison between predicted and actual revenue</p>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2 text-[11px] font-bold uppercase">
                                    <span className="w-2.5 h-2.5 rounded-full bg-primary" /> Actual
                                </div>
                                <div className="flex items-center gap-2 text-[11px] font-bold uppercase">
                                    <span className="w-2.5 h-2.5 rounded-full bg-muted" /> Predicted
                                </div>
                            </div>
                        </div>
                        <RevenueChart />
                    </Card>

                    <Card className="col-span-12 lg:col-span-4 border-none shadow-sm rounded-3xl p-8">
                        <CardTitle className="text-sm font-bold mb-8">Revenue by Source</CardTitle>
                        <ProductDonutChart />
                        <div className="mt-10 space-y-4">
                            {[
                                { label: "Direct Sales", value: "62%", color: "bg-primary" },
                                { label: "Partner Channel", value: "28%", color: "bg-[#10B981]" },
                                { label: "Affiliates", value: "10%", color: "bg-amber-500" },
                            ].map((s, i) => (
                                <div key={i} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className={cn("w-2.5 h-2.5 rounded-full", s.color)} />
                                        <span className="text-xs font-bold text-foreground">{s.label}</span>
                                    </div>
                                    <span className="text-xs font-black">{s.value}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Regional Breakdown Table/Chart Area */}
                <div className="grid grid-cols-12 gap-8">
                    <Card className="col-span-12 lg:col-span-6 border-none shadow-sm rounded-3xl p-8">
                        <CardTitle className="text-sm font-bold mb-8">Regional Sales Breakdown</CardTitle>
                        <div className="space-y-6">
                            {[
                                { region: "North America", value: "$ 642,000", percent: 85, color: "bg-primary" },
                                { region: "Europe", value: "$ 480,000", percent: 65, color: "bg-primary/80" },
                                { region: "Asia Pacific", value: "$ 210,000", percent: 35, color: "bg-primary/60" },
                                { region: "Others", value: "$ 85,000", percent: 15, color: "bg-primary/40" },
                            ].map((r, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <span className="text-xs font-bold text-foreground">{r.region}</span>
                                        <span className="text-sm font-black">{r.value}</span>
                                    </div>
                                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                        <div className={cn("h-full rounded-full transition-all duration-1000", r.color)} style={{ width: `${r.percent}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="col-span-12 lg:col-span-6 border-none shadow-sm rounded-3xl p-8 bg-primary text-white">
                        <CardTitle className="text-sm font-bold mb-6 text-white/80 uppercase tracking-widest">Growth Recommendation</CardTitle>
                        <div className="space-y-6">
                            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm border border-white/10">
                                <h4 className="text-lg font-bold mb-2">Optimize North America Retention</h4>
                                <p className="text-sm text-white/70 leading-relaxed font-medium">Your retention in NA has dropped by 4% this month. We recommend launching a re-engagement campaign for 'Partner' tier customers.</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-black">AI</div>
                                <div className="text-sm font-bold italic text-white/90">"Focusing on Asia Pacific logistics could increase net margin by 2.4%."</div>
                            </div>
                        </div>
                        <Button className="w-full mt-10 bg-white text-primary rounded-full font-black hover:bg-white/90">Generate AI Strategy</Button>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
