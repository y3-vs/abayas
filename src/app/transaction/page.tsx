import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Download, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TransactionPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Transaction Management</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Monitor and manage all customer transactions.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="rounded-full font-bold">
                            <Download className="w-4 h-4 mr-2" /> Export
                        </Button>
                        <Button className="rounded-full font-bold bg-primary hover:bg-primary/90">
                            + Create Manual Transaction
                        </Button>
                    </div>
                </div>

                {/* Filters & Search */}
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-12 lg:col-span-6 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input placeholder="Search transaction ID, customer name..." className="pl-10 rounded-xl bg-white border-muted" />
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex gap-3">
                        <Button variant="outline" className="rounded-xl flex-1 border-muted bg-white text-muted-foreground font-semibold">
                            <Filter className="w-4 h-4 mr-2" /> All Status
                        </Button>
                        <Button variant="outline" className="rounded-xl flex-1 border-muted bg-white text-muted-foreground font-semibold">
                            Date Range
                        </Button>
                        <Button variant="outline" className="rounded-xl border-muted bg-white px-4">
                            <Filter className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                {/* Transaction Table */}
                <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
                    <Table>
                        <TableHeader className="bg-muted/30">
                            <TableRow className="hover:bg-transparent border-muted">
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest pl-8">Transaction ID</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Date</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Customer</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Type</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Amount</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Status</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest pr-8 text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { id: "TRC-86920044", date: "Oct 15, 2023", customer: "Parisian Group", type: "Partner", amount: "$ 42,650", status: "Completed", statusColor: "green" },
                                { id: "TRC-37710362", date: "Oct 14, 2023", customer: "Charlotte Edin", type: "Member", amount: "$ 12,880", status: "Pending", statusColor: "amber" },
                                { id: "TRC-81953062", date: "Oct 12, 2023", customer: "Prohaska Ltd", type: "Member", amount: "$ 10,680", status: "Completed", statusColor: "green" },
                                { id: "TRC-99210452", date: "Oct 10, 2023", customer: "Jerome Bell", type: "Member", amount: "$ 5,400", status: "Cancelled", statusColor: "red" },
                                { id: "TRC-12290481", date: "Oct 08, 2023", customer: "Arlene McCoy", type: "Partner", amount: "$ 28,900", status: "Processing", statusColor: "blue" },
                            ].map((tx, i) => (
                                <TableRow key={i} className="hover:bg-muted/20 border-muted group transition-all">
                                    <TableCell className="text-[13px] font-bold pl-8 py-5">{tx.id}</TableCell>
                                    <TableCell className="text-[13px] font-medium text-muted-foreground">{tx.date}</TableCell>
                                    <TableCell className="text-[13px] font-bold">{tx.customer}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="rounded-full bg-secondary border-none text-[10px] px-3 font-bold uppercase tracking-tighter">
                                            {tx.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-[13px] font-black">{tx.amount}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className={cn("w-1.5 h-1.5 rounded-full", {
                                                "bg-[#10B981]": tx.statusColor === "green",
                                                "bg-amber-500": tx.statusColor === "amber",
                                                "bg-red-500": tx.statusColor === "red",
                                                "bg-primary": tx.statusColor === "blue",
                                            })} />
                                            <span className="text-[12px] font-bold text-foreground tracking-tight">{tx.status}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="pr-8 text-right">
                                        <Button variant="ghost" size="icon" className="rounded-full opacity-0 group-hover:opacity-100 transition-all">
                                            <MoreVertical className="w-4 h-4 text-muted-foreground" />
                                        </Button>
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
