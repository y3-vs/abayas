import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Wallet, PieChart, TrendingUp, ArrowRight, MoreVertical, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BudgetManagementPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Budget Management</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Allocate and monitor department budgets and spending.</p>
                    </div>
                    <Button className="rounded-full font-bold bg-primary hover:bg-primary/90 px-6">
                        <Plus className="w-4 h-4 mr-2" /> New Allocation
                    </Button>
                </div>

                {/* Total Budget Summary */}
                <Card className="bg-primary p-10 border-none shadow-xl rounded-[32px] text-white relative overflow-hidden">
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="space-y-4">
                            <div className="text-sm font-bold opacity-70 uppercase tracking-widest">Global Budget Overview</div>
                            <div className="text-5xl font-black tracking-tight">$ 4,892,000.00</div>
                            <div className="flex items-center gap-4 pt-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-white" />
                                    <span className="text-xs font-bold">Spent: $ 2,105,000</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-white/30" />
                                    <span className="text-xs font-bold opacity-70">Remaining: $ 2,787,000</span>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-auto flex items-center gap-8">
                            <div className="h-24 w-24 border-8 border-white/20 rounded-full relative flex items-center justify-center">
                                <div className="absolute inset-[-8px] border-8 border-white border-l-transparent border-t-transparent rounded-full rotate-45" />
                                <span className="text-sm font-black">42%</span>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-bold text-white/70">Next cycle starts in</div>
                                <div className="text-2xl font-black">12 Days</div>
                            </div>
                        </div>
                    </div>
                    {/* Abstract Background patterns */}
                    <div className="absolute top-[-20px] right-[-20px] w-64 h-64 bg-white/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-[-100px] left-[-50px] w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                </Card>

                {/* Department Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        { dept: "Marketing", allocated: "$ 1,200,000", spent: "$ 640,000", color: "bg-primary" },
                        { dept: "Research & Dev", allocated: "$ 2,000,000", spent: "$ 850,000", color: "bg-[#10B981]" },
                        { dept: "Operational", allocated: "$ 850,000", spent: "$ 420,000", color: "bg-amber-500" },
                        { dept: "Logistics", allocated: "$ 500,000", spent: "$ 105,000", color: "bg-primary/70" },
                        { dept: "Human Resource", allocated: "$ 200,000", spent: "$ 85,000", color: "bg-destructive/70" },
                    ].map((b, i) => (
                        <Card key={i} className="border-none shadow-sm rounded-3xl p-8 hover:scale-[1.02] transition-all cursor-pointer">
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-muted/50 flex items-center justify-center text-primary">
                                    <Wallet className="w-6 h-6" />
                                </div>
                                <Button variant="ghost" size="icon" className="rounded-full">
                                    <MoreVertical className="w-4 h-4 text-muted-foreground" />
                                </Button>
                            </div>
                            <h3 className="text-lg font-black tracking-tight mb-1">{b.dept}</h3>
                            <p className="text-[11px] text-muted-foreground font-bold uppercase tracking-widest mb-6">Annual Allocation</p>

                            <div className="space-y-4">
                                <div className="flex justify-between items-end text-sm">
                                    <span className="font-bold text-muted-foreground uppercase text-[10px]">Utilization</span>
                                    <span className="font-black">{Math.round((parseFloat(b.spent.replace(/[$,]/g, '')) / parseFloat(b.allocated.replace(/[$,]/g, ''))) * 100)}%</span>
                                </div>
                                <div className="h-2 w-full bg-muted rounded-full">
                                    <div className={cn("h-full rounded-full", b.color)} style={{ width: `${(parseFloat(b.spent.replace(/[$,]/g, '')) / parseFloat(b.allocated.replace(/[$,]/g, ''))) * 100}%` }} />
                                </div>
                                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                                    <div>
                                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">Allocated</div>
                                        <div className="text-[13px] font-black">{b.allocated}</div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">Spent</div>
                                        <div className="text-[13px] font-black">{b.spent}</div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                    <Card className="border-2 border-dashed border-muted rounded-3xl flex flex-col items-center justify-center p-8 text-center gap-4 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-all">
                            <Plus className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-all" />
                        </div>
                        <div>
                            <h3 className="font-bold text-foreground">Add New Department</h3>
                            <p className="text-xs text-muted-foreground font-medium mt-1">Expand your organizational budget structure.</p>
                        </div>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
}
