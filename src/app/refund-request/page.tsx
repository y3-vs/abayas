import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreVertical, RotateCcw, CheckCircle2, XCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RefundRequestPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Refund Requests</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Review and process customer refund claims.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="rounded-full font-bold">Download Report</Button>
                    </div>
                </div>

                {/* Refund Categories Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { label: "Total Requests", value: "142", icon: Clock, color: "text-primary bg-primary/10" },
                        { label: "Pending", value: "28", icon: Clock, color: "text-amber-500 bg-amber-500/10" },
                        { label: "Approved", value: "105", icon: CheckCircle2, color: "text-[#10B981] bg-[#10B981]/10" },
                        { label: "Rejected", value: "9", icon: XCircle, color: "text-destructive bg-destructive/10" },
                    ].map((stat, i) => (
                        <Card key={i} className="border-none shadow-sm rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.color)}>
                                    <stat.icon className="w-5 h-5" />
                                </div>
                                <MoreVertical className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">{stat.label}</div>
                            <div className="text-2xl font-black tracking-tight">{stat.value}</div>
                        </Card>
                    ))}
                </div>

                {/* Refund Table */}
                <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                    <Table>
                        <TableHeader className="bg-muted/30">
                            <TableRow className="hover:bg-transparent border-muted">
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest pl-8">Refund ID</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Customer</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Reason</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Amount</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Status</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest pr-8 text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { id: "RFD-10293", customer: "Jerome Bell", reason: "Defective Product", amount: "$ 125.00", status: "Pending", color: "amber" },
                                { id: "RFD-10291", customer: "Arlene McCoy", reason: "Wrong Size", amount: "$ 89.00", status: "Approved", color: "green" },
                                { id: "RFD-10288", customer: "Robert Fox", reason: "Changed Mind", amount: "$ 45.00", status: "Approved", color: "green" },
                                { id: "RFD-10285", customer: "Jane Cooper", reason: "Damaged in Shipping", amount: "$ 210.00", status: "Rejected", color: "red" },
                            ].map((refund, i) => (
                                <TableRow key={i} className="hover:bg-muted/20 border-muted group">
                                    <TableCell className="text-[13px] font-bold pl-8 py-5">{refund.id}</TableCell>
                                    <TableCell className="text-[13px] font-bold">{refund.customer}</TableCell>
                                    <TableCell className="text-[13px] font-medium text-muted-foreground">{refund.reason}</TableCell>
                                    <TableCell className="text-[13px] font-black">{refund.amount}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={cn("rounded-full border-none px-4 py-1 text-[10px] font-bold uppercase", {
                                            "bg-amber-500/10 text-amber-500": refund.color === "amber",
                                            "bg-[#10B981]/10 text-[#10B981]": refund.color === "green",
                                            "bg-red-500/10 text-red-500": refund.color === "red",
                                        })}>
                                            {refund.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="pr-8 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                            <Button size="sm" className="rounded-full h-8 text-[11px] font-bold">Approve</Button>
                                            <Button size="sm" variant="ghost" className="rounded-full h-8 text-[11px] font-bold text-destructive hover:text-destructive hover:bg-destructive/5">Reject</Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
            </div>
        </DashboardLayout>
    );
}
