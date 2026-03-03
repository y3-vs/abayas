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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Plus, MoreHorizontal, Package, Tag, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-end gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Product Management</h1>
                        <p className="text-muted-foreground text-sm uppercase tracking-wide font-semibold mt-1">Manage your inventory, pricing, and categories.</p>
                    </div>
                    <Button className="rounded-full font-bold bg-primary hover:bg-primary/90 px-6">
                        <Plus className="w-4 h-4 mr-2" /> Add New Product
                    </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: "Total Products", value: "1,240", icon: Package, color: "text-primary bg-primary/10" },
                        { title: "Active Categories", value: "24", icon: Tag, color: "text-amber-500 bg-amber-500/10" },
                        { title: "Out of Stock", value: "12", icon: Layers, color: "text-destructive bg-destructive/10" },
                    ].map((stat, i) => (
                        <Card key={i} className="border-none shadow-sm rounded-2xl p-6 flex items-center gap-4">
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.color)}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider leading-none mb-1">{stat.title}</div>
                                <div className="text-2xl font-black tracking-tight">{stat.value}</div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Product Table */}
                <Card className="border-none shadow-sm rounded-2xl p-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input placeholder="Search products by name, SKU..." className="pl-10 rounded-xl bg-muted/30 border-none h-11" />
                        </div>
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <Button variant="outline" className="rounded-xl font-bold border-muted h-11 px-4">
                                <Filter className="w-4 h-4 mr-2" /> Category
                            </Button>
                            <Button variant="outline" className="rounded-xl font-bold border-muted h-11 px-4">
                                Price Range
                            </Button>
                        </div>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent border-muted">
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Product Details</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Category</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Price</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Stock</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Total Sold</TableHead>
                                <TableHead className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { name: "Premium Leather Hoodie", sku: "APP-HD-001", cat: "Apparel", price: "$ 125.00", stock: "85", sold: "320", status: "Active" },
                                { name: "Wireless Pro Earbuds", sku: "ELE-EB-042", cat: "Electronics", price: "$ 89.99", stock: "24", sold: "1,105", status: "Active" },
                                { name: "Minimalist Desk Lamp", sku: "HOM-LP-112", cat: "Home Decor", price: "$ 45.00", stock: "0", sold: "240", status: "Out of Stock" },
                                { name: "Craft Canvas Bag", sku: "ACC-BG-882", cat: "Accessories", price: "$ 38.00", stock: "142", sold: "58", status: "Active" },
                            ].map((product, i) => (
                                <TableRow key={i} className="hover:bg-muted/30 border-muted">
                                    <TableCell className="py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center font-black text-muted-foreground text-[10px]">IMG</div>
                                            <div className="flex flex-col">
                                                <span className="text-[13px] font-black tracking-tight">{product.name}</span>
                                                <span className="text-[10px] text-muted-foreground font-bold tracking-widest mt-0.5">{product.sku}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="rounded-full bg-secondary border-none text-[10px] px-3 font-bold uppercase">{product.cat}</Badge>
                                    </TableCell>
                                    <TableCell className="text-[13px] font-black">{product.price}</TableCell>
                                    <TableCell className="text-[13px] font-bold">{product.stock}</TableCell>
                                    <TableCell className="text-[13px] font-bold">{product.sold}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge className={cn("rounded-full px-4 py-1 text-[10px] font-bold uppercase", {
                                            "bg-[#10B981]/10 text-[#10B981]": product.status === "Active",
                                            "bg-destructive/10 text-destructive": product.status === "Out of Stock",
                                        })}>
                                            {product.status}
                                        </Badge>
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
