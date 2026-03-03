import { Search, Bell, ChevronDown } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Header() {
    return (
        <header className="h-[80px] bg-background/80 backdrop-blur-md border-b flex items-center justify-between px-8 sticky top-0 z-30">
            <div className="flex-1 max-w-2xl relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    <Search className="w-4 h-4" />
                </div>
                <input
                    type="text"
                    placeholder="Search products, transaction code, invoice, etc..."
                    className="w-full bg-muted/50 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary outline-none transition-all"
                />
            </div>

            <div className="flex items-center gap-6">
                <button className="relative p-2 bg-muted/50 rounded-full hover:bg-muted transition-colors">
                    <Bell className="w-5 h-5 text-foreground" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background" />
                </button>

                <div className="flex items-center gap-3 pl-2 border-l">
                    <Avatar className="h-10 w-10 border-2 border-primary/20">
                        <AvatarImage src="/placeholder-user.jpg" alt="Andara" />
                        <AvatarFallback className="bg-primary/10 text-primary font-bold">AS</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-foreground flex items-center gap-1">
                            Andara <ChevronDown className="w-3 h-3 text-muted-foreground" />
                        </span>
                    </div>
                </div>
            </div>
        </header>
    )
}
