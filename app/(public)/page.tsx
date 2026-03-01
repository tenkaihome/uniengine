import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Music, Facebook, Cpu, Zap, ArrowRight, ShieldCheck, Activity } from "lucide-react";
import { DonateInlineCard } from "@/components/donate-modal";

export const metadata: Metadata = {
    title: "UniEngine - The Core Platform",
    description: "The ultimate engine for your daily media workflows and tools.",
};

export default function HomePage() {
    return (
        <div className="flex flex-col min-h-screen bg-black text-white selection:bg-emerald-500/30">
            {/* Dark Tech Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center text-center px-6">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
                    <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto space-y-8 flex flex-col items-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium text-sm backdrop-blur-md">
                        <Activity className="h-4 w-4 animate-pulse" />
                        <span>System Online • All engines operational</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.05]">
                        Power Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-500">
                            Digital Workflow
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl font-light">
                        UniEngine provides high-performance modules for your media operations. Secure, fast, and constantly evolving.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-8 w-full sm:w-auto justify-center">
                        <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-lg transition-all hover:scale-105 shadow-[0_0_40px_rgba(16,185,129,0.3)]">
                            <Link href="#modules">
                                <Zap className="mr-2 h-5 w-5" fill="currentColor" />
                                Start Exploring
                            </Link>
                        </Button>
                        <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 rounded-full border border-white/20 bg-transparent hover:bg-white/10 text-white hover:text-white font-medium text-lg transition-all">
                            <Link href="#architecture">
                                Learn More
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Modules Section */}
            <section id="modules" className="relative z-10 py-24 bg-zinc-950/50 border-y border-white/5">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex items-center gap-4 mb-12">
                        <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent flex-1" />
                        <h2 className="text-3xl font-black tracking-tight text-white uppercase flex items-center gap-3">
                            <Cpu className="h-8 w-8 text-emerald-400" />
                            Core Modules
                        </h2>
                        <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent flex-1" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {/* Module 1 */}
                        <div className="group relative rounded-3xl bg-zinc-900 border border-white/10 p-8 overflow-hidden hover:border-emerald-500/50 transition-colors">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] -mr-32 -mt-32 transition-opacity opacity-0 group-hover:opacity-100" />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                                    <Music className="h-7 w-7 text-black" />
                                </div>
                                <h3 className="text-3xl font-bold mb-4 text-white">TikTok Engine</h3>
                                <p className="text-neutral-400 mb-8 flex-1 text-lg">
                                    Extract high-fidelity media without watermarks. High-throughput processing node for TikTok.
                                </p>
                                <Button asChild className="w-full sm:w-max h-12 rounded-xl bg-white/10 hover:bg-emerald-500 hover:text-black text-white font-semibold transition-all group/btn">
                                    <Link href="/tiktok">
                                        Launch Tool
                                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        {/* Module 2 */}
                        <div className="group relative rounded-3xl bg-zinc-900 border border-white/10 p-8 overflow-hidden hover:border-[#1877F2]/50 transition-colors">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#1877F2]/10 rounded-full blur-[80px] -mr-32 -mt-32 transition-opacity opacity-0 group-hover:opacity-100" />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="h-14 w-14 rounded-2xl bg-[#1877F2] flex items-center justify-center mb-6 shadow-lg shadow-[#1877F2]/20 group-hover:scale-110 transition-transform">
                                    <Facebook className="h-7 w-7 text-white" />
                                </div>
                                <h3 className="text-3xl font-bold mb-4 text-white">Facebook Engine</h3>
                                <p className="text-neutral-400 mb-8 flex-1 text-lg">
                                    High-definition content retrieval system for public Facebook videos, Reels, and Watch.
                                </p>
                                <Button asChild className="w-full sm:w-max h-12 rounded-xl bg-white/10 hover:bg-[#1877F2] hover:text-white text-white font-semibold transition-all group/btn">
                                    <Link href="/facebook">
                                        Launch Tool
                                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Architecture Details */}
            <section id="architecture" className="py-24 container mx-auto px-6 lg:px-12">
                <div className="rounded-[2.5rem] bg-gradient-to-b from-zinc-900 to-black border border-white/10 p-10 lg:p-16 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                    <div className="relative z-10 flex-1 space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-bold uppercase tracking-wider">
                            <ShieldCheck className="h-4 w-4" /> System Specs
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-black">Built for speed <br />and privacy.</h2>
                        <ul className="space-y-4 pt-4">
                            {[
                                "No authentication protocols required.",
                                "Client-side telemetry disabled. Complete privacy.",
                                "Global CDN delivery for maximum bandwidth.",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-4 text-neutral-300 text-lg">
                                    <div className="h-6 w-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                        <div className="h-2 w-2 rounded-full bg-emerald-400" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative z-10 lg:w-1/3 w-full bg-zinc-950 rounded-3xl p-8 border border-white/10 shadow-2xl">
                        <div className="flex items-center justify-center mb-6">
                            <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                                <Cpu className="h-10 w-10 text-black" />
                            </div>
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-bold mb-2">Engine Core Status</h3>
                            <p className="text-emerald-400 font-mono text-sm bg-emerald-500/10 p-2 rounded-lg">Operational (Latency: 12ms)</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* System Support / Donate */}
            <section className="py-24 bg-zinc-950 border-t border-white/5 relative">
                <div className="container mx-auto px-6 lg:px-12 relative z-10">
                    <div className="max-w-3xl mx-auto text-center space-y-8">
                        <div className="inline-flex h-16 w-16 mx-auto rounded-full bg-white/5 border border-white/10 items-center justify-center mb-4">
                            <Zap className="h-8 w-8 text-emerald-400" />
                        </div>
                        <h2 className="text-4xl font-black">Maintain The Engine</h2>
                        <p className="text-xl text-neutral-400">
                            UniEngine is a free utility. Server nodes cost money to run. If these modules accelerate your workflow, allocate some resources to keep the servers online.
                        </p>
                        <div className="pt-8">
                            <DonateInlineCard />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
