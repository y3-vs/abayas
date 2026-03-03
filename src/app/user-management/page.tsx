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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, UserPlus, Mail, Shield, ShieldAlert, ShieldCheck, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";

export default function UserManagementPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">User Management</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Manage team members and access permissions.</p>
                    </div>
                    <Button className="rounded-full font-bold bg-primary hover:bg-primary/90 px-6 shadow-lg shadow-primary/20">
                        <UserPlus className="w-4 h-4 mr-2" /> Invite Member
                    </Button>
                </div>

                {/* User Stats Card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { label: "Total Active Users", value: "32", icon: ShieldCheck, color: "text-[#10B981]", sub: "All roles" },
                        { label: "Pending Invites", value: "5", icon: Mail, color: "text-amber-500", sub: "Expiring in 24h" },
                        { label: "Admin Roles", value: "4", icon: Shield, color: "text-primary", sub: "Full access" },
                    ].map((stat, i) => (
                        <Card key={i} className="border-none shadow-sm rounded-2xl p-6">
                            <div className="flex items-center gap-4">
                                <div className={cn("w-12 h-12 rounded-2xl bg-muted/50 flex items-center justify-center", stat.color)}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</div>
                                    <div className="text-2xl font-black">{stat.value}</div>
                                    <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight mt-1">{stat.sub}</div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Users Table */}
                <Card className="border-none shadow-sm rounded-3xl overflow-hidden p-0">
                    <div className="p-8 border-b flex flex-col md:flex-row justify-between items-center gap-4 bg-white">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input placeholder="Search users name, email..." className="pl-10 rounded-xl bg-muted/30 border-none h-11 font-medium" />
                        </div>
                        <div className="flex items-center gap-3">
                            <Button variant="outline" className="rounded-xl font-bold border-muted px-6 h-11">Filter Role</Button>
                            <Button variant="outline" className="rounded-xl font-bold border-muted px-6 h-11">Status</Button>
                        </div>
                    </div>

                    <Table>
                        <TableHeader className="bg-muted/5">
                            <TableRow className="hover:bg-transparent border-muted">
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest pl-10 py-5">Full Name</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Role</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Direct Reports</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Join Date</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Status</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest pr-10 text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { name: "Andara Sya", email: "andara.sya@currio.com", role: "Owner", reports: "All", date: "Jan 12, 2023", status: "Active" },
                                { name: "Jerome Bell", email: "jerome.b@currio.com", role: "Manager", reports: "12 members", date: "Feb 05, 2023", status: "Active" },
                                { name: "Arlene McCoy", email: "arlene.m@currio.com", role: "Analyst", reports: "0 members", date: "Mar 22, 2023", status: "Active" },
                                { name: "Robert Fox", email: "robert.f@currio.com", role: "Editor", reports: "0 members", date: "Apr 10, 2023", status: "Inactive" },
                                { name: "Jane Cooper", email: "jane.c@currio.com", role: "Analyst", reports: "2 members", date: "Jun 18, 2023", status: "Active" },
                            ].map((user, i) => (
                                <TableRow key={i} className="hover:bg-muted/30 border-muted group transition-all">
                                    <TableCell className="pl-10 py-6">
                                        <div className="flex items-center gap-4">
                                            <Avatar className="w-10 h-10 border-2 border-primary/10">
                                                <AvatarFallback className="bg-primary/5 text-primary font-bold text-xs">{user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="text-[14px] font-black tracking-tight leading-none mb-1">{user.name}</span>
                                                <span className="text-[11px] text-muted-foreground font-semibold">{user.email}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={cn("rounded-full border-none px-4 py-1 text-[10px] font-bold uppercase", {
                                            "bg-primary/10 text-primary": user.role === "Owner" || user.role === "Manager",
                                            "bg-muted text-muted-foreground": user.role !== "Owner" && user.role !== "Manager",
                                        })}>
                                            {user.role}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-[13px] font-bold text-muted-foreground">{user.reports}</TableCell>
                                    <TableCell className="text-[13px] font-bold text-muted-foreground">{user.date}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className={cn("w-1.5 h-1.5 rounded-full", user.status === "Active" ? "bg-[#10B981]" : "bg-muted-foreground")} />
                                            <span className="text-[12px] font-bold">{user.status}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="pr-10 text-right">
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
