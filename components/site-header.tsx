"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import {
    Search,
    Menu,
    Cpu,
    Heart,
    Music,
    Facebook,
    Zap,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { DonateModal } from "@/components/donate-modal";

export function SiteHeader() {
    const pathname = usePathname();
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isDonateOpen, setIsDonateOpen] = useState(false);

    return (
        <>
            <DonateModal open={isDonateOpen} onClose={() => setIsDonateOpen(false)} />
            <header className="sticky top-0 z-50 w-full border-b border-border/10 bg-black/80 backdrop-blur-2xl text-white">
                <div className="container mx-auto flex h-20 items-center justify-between px-6 lg:px-12">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 font-black text-2xl group outline-none">
                        <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.6)]">
                            <Cpu className="h-6 w-6" strokeWidth={2.5} />
                        </div>
                        <span className="tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-neutral-400 group-hover:to-white transition-all">
                            UniEngine
                        </span>
                    </Link>

                    {/* Centered Nav */}
                    <nav className="hidden md:flex items-center gap-1 bg-white/5 px-2 py-1.5 rounded-full border border-white/10">
                        <Link
                            href="/tiktok"
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all hover:bg-white/10",
                                pathname === "/tiktok" ? "bg-white/10 text-emerald-400" : "text-neutral-300"
                            )}
                        >
                            <Music className="h-4 w-4" />
                            TikTok Engine
                        </Link>
                        <Link
                            href="/facebook"
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all hover:bg-white/10",
                                pathname === "/facebook" ? "bg-white/10 text-emerald-400" : "text-neutral-300"
                            )}
                        >
                            <Facebook className="h-4 w-4" />
                            Facebook Engine
                        </Link>
                    </nav>

                    {/* Right Section */}
                    <div className="flex items-center gap-4">
                        <div className="hidden lg:flex relative group">
                            <div className={cn(
                                "absolute inset-0 bg-emerald-500/20 blur-md rounded-full transition-opacity duration-300",
                                isSearchFocused ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                            )} />
                            <div className="relative flex items-center bg-white/10 rounded-full border border-white/10 px-4 py-2 transition-colors focus-within:bg-white/15 focus-within:border-emerald-500/50">
                                <Search className="h-4 w-4 text-neutral-400 mr-2" />
                                <Input
                                    placeholder="Search modules..."
                                    className="w-48 bg-transparent border-0 h-auto p-0 text-sm text-white placeholder:text-neutral-500 focus-visible:ring-0"
                                    onFocus={() => setIsSearchFocused(true)}
                                    onBlur={() => setIsSearchFocused(false)}
                                />
                            </div>
                        </div>

                        <Button
                            onClick={() => setIsDonateOpen(true)}
                            className="hidden sm:flex items-center gap-2 rounded-full bg-white text-black hover:bg-neutral-200 font-bold px-6 shadow-[0_4px_14px_0_rgba(255,255,255,0.39)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.23)] hover:-translate-y-0.5 transition-all"
                        >
                            <Zap className="h-4 w-4 text-emerald-600" fill="currentColor" />
                            Buy me a coffee
                        </Button>

                        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/10 rounded-full" suppressHydrationWarning>
                                    <Menu className="h-6 w-6" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-[300px] border-l-white/10 bg-zinc-950 p-6">
                                <SheetHeader className="text-left mb-8">
                                    <SheetTitle className="flex items-center gap-3 text-white">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white">
                                            <Cpu className="h-6 w-6" />
                                        </div>
                                        <span className="font-black text-xl tracking-tighter">UniEngine</span>
                                    </SheetTitle>
                                </SheetHeader>
                                <nav className="flex flex-col gap-2">
                                    <Link
                                        href="/"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-300 hover:bg-white/10 hover:text-white transition-all font-medium"
                                    >
                                        <Cpu className="h-5 w-5 text-emerald-400" />
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/tiktok"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-300 hover:bg-white/10 hover:text-white transition-all font-medium"
                                    >
                                        <Music className="h-5 w-5" />
                                        TikTok Engine
                                    </Link>
                                    <Link
                                        href="/facebook"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-300 hover:bg-white/10 hover:text-white transition-all font-medium"
                                    >
                                        <Facebook className="h-5 w-5" />
                                        Facebook Engine
                                    </Link>
                                    <div className="h-px bg-white/10 my-4" />
                                    <Button
                                        onClick={() => { setMobileOpen(false); setIsDonateOpen(true); }}
                                        className="w-full rounded-xl bg-white text-black hover:bg-neutral-200 font-bold py-6"
                                    >
                                        <Zap className="mr-2 h-5 w-5 text-emerald-600" fill="currentColor" />
                                        Buy me a coffee
                                    </Button>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </header>
        </>
    );
}

