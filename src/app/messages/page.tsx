import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Send, Paperclip, MoreVertical, Phone, Video, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function MessagesPage() {
    return (
        <DashboardLayout>
            <div className="h-[calc(100vh-140px)] flex border rounded-3xl overflow-hidden bg-white shadow-sm">
                {/* Sidebar: Chat List */}
                <div className="w-[380px] border-r flex flex-col bg-muted/5">
                    <div className="p-6 space-y-4">
                        <h2 className="text-xl font-bold">Messages</h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input placeholder="Search messages..." className="pl-10 rounded-xl bg-muted/30 border-none" />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {[
                            { name: "Parisian Group", lastMsg: "Did you check the invoice for last...", time: "12:45 PM", unread: 2, active: true },
                            { name: "Charlotte Edin", lastMsg: "The distribution to Malaysia is...", time: "Yesterday", unread: 0 },
                            { name: "Prohaska Ltd", lastMsg: "We need to discuss the bulk order...", time: "Yesterday", unread: 0 },
                            { name: "Jerome Bell", lastMsg: "Thanks for the quick refund processing", time: "Oct 12", unread: 0 },
                            { name: "Arlene McCoy", lastMsg: "New product samples arrived today", time: "Oct 11", unread: 0 },
                        ].map((chat, i) => (
                            <div key={i} className={cn("flex items-center gap-4 p-5 cursor-pointer hover:bg-muted/10 transition-all border-l-4 border-transparent", {
                                "bg-primary/5 border-primary": chat.active
                            })}>
                                <Avatar className="w-12 h-12">
                                    <AvatarFallback className="bg-primary/10 text-primary font-bold">{chat.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-sm font-bold text-foreground truncate">{chat.name}</span>
                                        <span className="text-[10px] text-muted-foreground font-medium">{chat.time}</span>
                                    </div>
                                    <p className="text-[12px] text-muted-foreground truncate font-medium">{chat.lastMsg}</p>
                                </div>
                                {chat.unread > 0 && (
                                    <div className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                                        {chat.unread}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Window */}
                <div className="flex-1 flex flex-col">
                    {/* Chat Header */}
                    <div className="p-5 border-b flex items-center justify-between bg-white shadow-sm z-10">
                        <div className="flex items-center gap-4">
                            <Avatar className="w-10 h-10 border-2 border-primary/20">
                                <AvatarFallback className="bg-primary/10 text-primary font-bold">PG</AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="text-sm font-bold">Parisian Group</h3>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                                    <span className="text-[11px] text-muted-foreground font-semibold">Online</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {[Phone, Video, Info].map((Icon, i) => (
                                <Button key={i} variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary transition-all">
                                    <Icon className="w-4 h-4" />
                                </Button>
                            ))}
                            <Button variant="ghost" size="icon" className="rounded-full">
                                <MoreVertical className="w-4 h-4 text-muted-foreground" />
                            </Button>
                        </div>
                    </div>

                    {/* Chat Messages Area */}
                    <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-muted/5">
                        <div className="flex justify-center">
                            <Badge variant="outline" className="rounded-full bg-white border-muted text-[10px] px-4 font-bold text-muted-foreground py-1 shadow-sm uppercase">Yesterday</Badge>
                        </div>

                        <div className="flex items-start gap-4">
                            <Avatar className="w-8 h-8 mt-1">
                                <AvatarFallback className="bg-primary/10 text-primary font-bold text-[10px]">PG</AvatarFallback>
                            </Avatar>
                            <div className="space-y-2 max-w-[60%]">
                                <div className="bg-white border rounded-2xl rounded-tl-none p-4 shadow-sm">
                                    <p className="text-sm font-medium leading-relaxed">Hello Andara! We've reviewed the distribution plans for Australia. Everything looks good, but we have a small question regarding the customs clearance in Perth.</p>
                                </div>
                                <span className="text-[10px] text-muted-foreground font-bold px-1">12:45 PM</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 flex-row-reverse">
                            <Avatar className="w-8 h-8 mt-1">
                                <AvatarFallback className="bg-primary text-white font-bold text-[10px]">AN</AvatarFallback>
                            </Avatar>
                            <div className="space-y-2 max-w-[60%] flex flex-col items-end">
                                <div className="bg-primary text-white rounded-2xl rounded-tr-none p-4 shadow-sm">
                                    <p className="text-sm font-medium leading-relaxed">Hi team! Glad to hear. For the Perth port, our clearing agent usually handles the paperwork 48 hours before arrival. I'll send you the contact details shortly.</p>
                                </div>
                                <span className="text-[10px] text-muted-foreground font-bold px-1">12:48 PM</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <Avatar className="w-8 h-8 mt-1">
                                <AvatarFallback className="bg-primary/10 text-primary font-bold text-[10px]">PG</AvatarFallback>
                            </Avatar>
                            <div className="space-y-2 max-w-[60%]">
                                <div className="bg-white border rounded-2xl rounded-tl-none p-4 shadow-sm">
                                    <p className="text-sm font-medium leading-relaxed">That would be great. Thank you!</p>
                                </div>
                                <span className="text-[10px] text-muted-foreground font-bold px-1">12:50 PM</span>
                            </div>
                        </div>
                    </div>

                    {/* Chat Input */}
                    <div className="p-6 border-t bg-white">
                        <div className="flex items-center gap-4 bg-muted/20 border-none rounded-2xl px-6 py-2">
                            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-primary">
                                <Paperclip className="w-5 h-5" />
                            </Button>
                            <input
                                placeholder="Type your message here..."
                                className="flex-1 bg-transparent border-none outline-none text-sm font-medium h-12"
                            />
                            <Button className="rounded-xl bg-primary hover:bg-primary/90 px-6 font-bold shadow-lg shadow-primary/20">
                                <Send className="w-4 h-4 mr-2" /> Send
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
