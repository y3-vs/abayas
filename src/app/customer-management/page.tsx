import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Search,
    UserPlus,
    Mail,
    Phone,
    MapPin,
    History,
    Star,
    MoreVertical,
    ChevronRight,
    TrendingUp,
    CreditCard
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function CustomerManagementPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Customer Relationship</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Analyze and manage your customer database.</p>
                    </div>
                    <Button className="rounded-full font-bold bg-primary hover:bg-primary/90 px-6 shadow-lg shadow-primary/20">
                        <UserPlus className="w-4 h-4 mr-2" /> Add New Customer
                    </Button>
                </div>

                {/* Customer Experience Grid */}
                <div className="grid grid-cols-12 gap-8">
                    {/* Left Column: Customer Details Focus */}
                    <div className="col-span-12 lg:col-span-8 space-y-8">
                        <div className="grid grid-cols-3 gap-6">
                            {[
                                { label: "Active Customers", value: "14,802", trend: "+ 12%", trendType: "up" },
                                { label: "Avg. Engagement", value: "85%", trend: "+ 5.2%", trendType: "up" },
                                { label: "Churn Rate", value: "1.2%", trend: "- 0.4%", trendType: "down" },
                            ].map((stat, i) => (
                                <Card key={i} className="border-none shadow-sm rounded-2xl p-6">
                                    <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</div>
                                    <div className="text-2xl font-black">{stat.value}</div>
                                    <div className={cn("text-[10px] font-bold mt-1", stat.trendType === "down" ? "text-destructive" : "text-[#10B981]")}>{stat.trend} <span className="text-muted-foreground uppercase">vs Jan</span></div>
                                </Card>
                            ))}
                        </div>

                        <Card className="border-none shadow-sm rounded-3xl overflow-hidden p-0">
                            <div className="p-8 border-b bg-white flex flex-col md:flex-row justify-between items-center gap-4">
                                <div className="relative w-full md:w-96">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input placeholder="Search customers..." className="pl-10 rounded-xl bg-muted/30 border-none h-11" />
                                </div>
                                <div className="flex items-center gap-3">
                                    <Button variant="outline" className="rounded-xl font-bold border-muted">Loyalty Tier</Button>
                                    <Button variant="outline" className="rounded-xl font-bold border-muted">Last Active</Button>
                                </div>
                            </div>
                            <div className="divide-y">
                                {[
                                    { name: "Andara Sya", email: "andara.sya@gmail.com", country: "United State", tier: "Gold Member", spent: "$ 12,850", orders: 42, history: "High" },
                                    { name: "Jerome Bell", email: "jerome.b@gmail.com", country: "Canada", tier: "Silver Member", spent: "$ 5,420", orders: 12, history: "Medium" },
                                    { name: "Arlene McCoy", email: "arlene.m@gmail.com", country: "Australia", tier: "Platinum Member", spent: "$ 48,900", orders: 115, history: "Pro" },
                                    { name: "Robert Fox", email: "robert.f@gmail.com", country: "Malaysia", tier: "Member", spent: "$ 850", orders: 2, history: "Low" },
                                ].map((customer, i) => (
                                    <div key={i} className="p-6 flex items-center justify-between hover:bg-muted/10 transition-all cursor-pointer group">
                                        <div className="flex items-center gap-4 flex-1">
                                            <Avatar className="w-12 h-12 border-2 border-primary/10">
                                                <AvatarFallback className="bg-primary/5 text-primary font-bold">{customer.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black tracking-tight">{customer.name}</span>
                                                <span className="text-[11px] text-muted-foreground font-semibold">{customer.email}</span>
                                            </div>
                                        </div>
                                        <div className="flex-1 hidden md:block">
                                            <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-1">Region</div>
                                            <div className="text-xs font-bold flex items-center gap-1.5"><MapPin className="w-3 h-3 text-muted-foreground" /> {customer.country}</div>
                                        </div>
                                        <div className="flex-1 hidden md:block">
                                            <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-1">Total Spent</div>
                                            <div className="text-sm font-black text-primary">{customer.spent}</div>
                                        </div>
                                        <div className="flex-1 hidden md:block">
                                            <Badge variant="outline" className="rounded-full bg-secondary border-none text-[10px] px-3 font-bold uppercase">{customer.tier}</Badge>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="text-right">
                                                <div className="text-[11px] font-black text-foreground">{customer.orders} <span className="text-muted-foreground font-medium">Orders</span></div>
                                                <div className="text-[10px] text-[#10B981] font-bold uppercase">{customer.history} Impact</div>
                                            </div>
                                            <Button variant="ghost" size="icon" className="rounded-full">
                                                <ChevronRight className="w-5 h-5 text-muted-foreground" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Right Column: Mini Dashboard */}
                    <div className="col-span-12 lg:col-span-4 space-y-8">
                        <Card className="border-none shadow-sm rounded-3xl p-8 bg-white overflow-hidden relative">
                            <div className="relative z-10">
                                <CardTitle className="text-sm font-bold mb-6">Customer Ratings</CardTitle>
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="text-4xl font-extrabold tracking-tighter">4.9</div>
                                    <div className="space-y-1">
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3 h-3 fill-amber-500 text-amber-500" />)}
                                        </div>
                                        <div className="text-[11px] text-muted-foreground font-bold uppercase tracking-tight">Based on 1,240 reviews</div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[5, 4, 3, 2, 1].map((rating) => (
                                        <div key={rating} className="flex items-center gap-4">
                                            <span className="text-[11px] font-bold text-muted-foreground w-4">{rating}</span>
                                            <div className="flex-1 h-1.5 bg-muted rounded-full">
                                                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${rating === 5 ? 85 : rating === 4 ? 12 : 3}%` }} />
                                            </div>
                                            <span className="text-[11px] font-bold text-muted-foreground w-10 text-right">{rating === 5 ? "85%" : rating === 4 ? "12%" : "3%"}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Card>

                        <Card className="border-none shadow-sm rounded-[32px] p-8 bg-muted/40 border-[1px] border-white/40">
                            <CardTitle className="text-sm font-bold mb-6">Loyalty Program</CardTitle>
                            <div className="space-y-6">
                                <div className="bg-primary p-6 rounded-2xl text-white shadow-lg shadow-primary/20">
                                    <div className="flex justify-between items-start mb-4">
                                        <CreditCard className="w-8 h-8 opacity-50" />
                                        <div className="text-[10px] font-black uppercase tracking-widest">Premium Card</div>
                                    </div>
                                    <div className="text-xl font-black mb-1">PLATINUM TIER</div>
                                    <div className="text-[10px] opacity-70 font-bold uppercase">Membership ID: CUR-882-110</div>
                                </div>
                                <div className="space-y-4">
                                    <div className="p-4 bg-white rounded-2xl flex items-center justify-between shadow-sm">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                                                <TrendingUp className="w-4 h-4 text-amber-500" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-foreground">Next Tier Goal</div>
                                                <div className="text-[10px] text-muted-foreground font-semibold">Spend $2,400 more for Elite</div>
                                            </div>
                                        </div>
                                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                                    </div>
                                    <p className="text-[11px] text-muted-foreground text-center font-bold uppercase tracking-tight">Unlock exclusive partner benefits</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
