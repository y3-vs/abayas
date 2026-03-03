"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    FileText,
    CreditCard,
    Package,
    MessageSquare,
    Undo2,
    Truck,
    BarChart3,
    Users,
    Wallet,
    Users2,
    Settings,
    Moon,
    Sun
} from "lucide-react"

const menuItems = [
    {
        title: "MAIN MENU",
        items: [
            { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
            { name: "Reports", href: "/reports", icon: FileText },
            { name: "Transaction", href: "/transaction", icon: CreditCard },
        ],
    },
    {
        title: "MARKETING",
        items: [
            { name: "Products", href: "/products", icon: Package },
            { name: "Messages", href: "/messages", icon: MessageSquare },
            { name: "Refund Request", href: "/refund-request", icon: Undo2 },
            { name: "Distribution", href: "/distribution", icon: Truck },
            { name: "Performance Analysis", href: "/performance-analysis", icon: BarChart3 },
        ],
    },
    {
        title: "MANAGEMENT",
        items: [
            { name: "User Management", href: "/user-management", icon: Users },
            { name: "Budget Management", href: "/budget-management", icon: Wallet },
            { name: "Customer Management", href: "/customer-management", icon: Users2 },
        ],
    },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="flex bg-sidebar border-r flex-col w-[260px] h-screen fixed left-0 top-0 z-40">
            <div className="p-6 flex items-center gap-2">
                <div className="bg-primary p-2 rounded-lg">
                    <div className="w-5 h-5 border-2 border-white rounded-sm flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    </div>
                </div>
                <span className="text-xl font-bold text-primary tracking-tight">Currio</span>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
                {menuItems.map((section) => (
                    <div key={section.title}>
                        <h3 className="px-4 text-[11px] font-semibold text-muted-foreground tracking-wider mb-3 uppercase">
                            {section.title}
                        </h3>
                        <div className="space-y-1">
                            {section.items.map((item) => {
                                const isActive = pathname === item.href
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                                            isActive
                                                ? "bg-primary/10 text-primary"
                                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                        )}
                                    >
                                        <item.icon className={cn("w-[20px] h-[20px]", isActive ? "text-primary" : "text-muted-foreground")} />
                                        {item.name}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 mt-auto">
                <button className="flex items-center justify-between w-full px-4 py-3 bg-muted/50 rounded-full text-sm font-medium text-foreground hover:bg-muted transition-colors">
                    <div className="flex items-center gap-2">
                        <Moon className="w-4 h-4" />
                        Appearance
                    </div>
                    <div className="w-8 h-4 bg-border rounded-full relative">
                        <div className="absolute left-1 top-1 w-2 h-2 bg-foreground rounded-full" />
                    </div>
                </button>
            </div>
        </div>
    )
}
