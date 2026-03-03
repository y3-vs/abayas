import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Truck, MapPin, Package, Clock, ShieldCheck, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DistributionPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Logistics & Distribution</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Track shipping progress and distribution networks.</p>
                    </div>
                    <Button className="rounded-full font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                        Track New Shipment
                    </Button>
                </div>

                {/* Real-time Map Placeholder */}
                <Card className="border-none shadow-sm rounded-3xl overflow-hidden h-[400px] bg-muted relative">
                    <div className="absolute inset-0 flex items-center justify-center flex-col text-muted-foreground">
                        <MapPin className="w-12 h-12 mb-4 opacity-20" />
                        <span className="text-sm font-bold uppercase tracking-widest opacity-20">Distribution Network Visualization</span>
                    </div>

                    {/* Floating Info Cards */}
                    <div className="absolute top-8 left-8 space-y-4 w-72">
                        <Card className="p-4 rounded-2xl shadow-xl border-none bg-white/90 backdrop-blur-md">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                                    <Truck className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-[11px] font-bold text-muted-foreground tracking-tight">Active Shipments</div>
                                    <div className="text-lg font-black leading-none">128 Packages</div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { dest: "Kuala Lumpur, MY", status: "On Transit", color: "primary" },
                                    { dest: "Melbourne, AU", status: "Arriving Soon", color: "success" },
                                ].map((s, i) => (
                                    <div key={i} className="flex justify-between items-center text-[12px]">
                                        <span className="font-bold text-foreground">{s.dest}</span>
                                        <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold", {
                                            "bg-primary/10 text-primary": s.color === "primary",
                                            "bg-[#10B981]/10 text-[#10B981]": s.color === "success"
                                        })}>{s.status}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </Card>

                {/* Distribution Details Grid */}
                <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-12 lg:col-span-4 space-y-6">
                        <h3 className="text-lg font-bold px-1">Logistics Partners</h3>
                        <div className="space-y-4">
                            {[
                                { name: "Global Express", reliability: "98.5%", logo: "GE" },
                                { name: "FastWay Logistics", reliability: "94.2%", logo: "FW" },
                                { name: "SkyPort Air Cargo", reliability: "99.1%", logo: "SP" },
                            ].map((p, i) => (
                                <Card key={i} className="p-5 border-none shadow-sm rounded-2xl hover:scale-[1.02] transition-all cursor-pointer group">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center font-black text-muted-foreground group-hover:bg-primary group-hover:text-white transition-all">{p.logo}</div>
                                            <div>
                                                <div className="text-sm font-bold text-foreground">{p.name}</div>
                                                <div className="text-[11px] text-muted-foreground font-bold flex items-center gap-1 mt-1">
                                                    <ShieldCheck className="w-3 h-3 text-[#10B981]" /> High Reliability
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-black text-primary">{p.reliability}</div>
                                            <div className="text-[10px] text-muted-foreground font-bold tracking-tighter">SUCCESS RATE</div>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <div className="col-span-12 lg:col-span-8 space-y-6">
                        <h3 className="text-lg font-bold px-1">Recent Shipments</h3>
                        <Card className="border-none shadow-sm rounded-2xl overflow-hidden p-0">
                            <div className="divide-y">
                                {[
                                    { id: "SHP-9021", dest: "Auckland, NZ", item: "Premium Hoodie", qty: "20", status: "Delivered", time: "2 hours ago" },
                                    { id: "SHP-8821", dest: "Perth, AU", item: "Leather Wallet", qty: "50", status: "In Transit", time: "5 hours ago" },
                                    { id: "SHP-8815", dest: "Jakarta, ID", item: "Wireless Earbuds", qty: "12", status: "Processing", time: "Yesterday" },
                                ].map((shp, i) => (
                                    <div key={i} className="flex items-center justify-between p-6 hover:bg-muted/10 transition-all">
                                        <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground">
                                                <Package className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <div className="text-[11px] font-black text-primary tracking-widest mb-1">{shp.id}</div>
                                                <div className="text-sm font-bold text-foreground">{shp.item} <span className="text-muted-foreground font-medium">• {shp.qty} units</span></div>
                                                <div className="text-[11px] text-muted-foreground font-bold flex items-center gap-1 mt-1">
                                                    <MapPin className="w-3 h-3" /> {shp.dest}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <div className="text-right">
                                                <div className={cn("text-[11px] font-bold uppercase py-1 px-3 rounded-full inline-block mb-1", {
                                                    "bg-[#10B981]/10 text-[#10B981]": shp.status === "Delivered",
                                                    "bg-primary/10 text-primary": shp.status === "In Transit",
                                                    "bg-muted text-muted-foreground": shp.status === "Processing",
                                                })}>{shp.status}</div>
                                                <div className="text-[10px] text-muted-foreground font-bold flex items-center justify-end gap-1">
                                                    <Clock className="w-3 h-3" /> {shp.time}
                                                </div>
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
                </div>
            </div>
        </DashboardLayout>
    );
}
