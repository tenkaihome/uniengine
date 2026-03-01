import Link from "next/link";
import { Cpu, Github, Twitter, Zap, Activity } from "lucide-react";

export function SiteFooter() {
    return (
        <footer className="border-t border-white/5 bg-black mt-auto relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute -left-1/4 -bottom-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -right-1/4 -bottom-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none" />
            </div>

            <div className="container px-6 lg:px-12 py-16 mx-auto relative z-10">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:grid-cols-5">
                    <div className="md:col-span-2 lg:col-span-3 space-y-6">
                        <Link href="/" className="flex items-center gap-3 font-black text-2xl group outline-none w-max">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500/20 to-teal-400/20 border border-emerald-500/30 text-emerald-400 backdrop-blur-sm group-hover:scale-110 transition-transform">
                                <Cpu className="h-5 w-5" />
                            </div>
                            <span className="tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-500">
                                UniEngine
                            </span>
                        </Link>
                        <p className="text-sm text-neutral-400 max-w-sm leading-relaxed font-light">
                            Advanced modules for high-performance media operations. Built with a focus on speed, privacy, and seamless user experience.
                        </p>
                        <div className="flex items-center gap-2">
                            <div className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-xs text-neutral-500 font-medium">All Systems Operational</span>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/80">Engines</h3>
                        <ul className="space-y-4 text-sm font-medium">
                            <li>
                                <Link href="/tiktok" className="text-neutral-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
                                    <Activity className="h-3.5 w-3.5" /> TikTok Module
                                </Link>
                            </li>
                            <li>
                                <Link href="/facebook" className="text-neutral-400 hover:text-[#1877F2] transition-colors flex items-center gap-2">
                                    <Activity className="h-3.5 w-3.5" /> Facebook Module
                                </Link>
                            </li>
                            <li>
                                <Link href="/#support" className="text-neutral-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
                                    <Zap className="h-3.5 w-3.5" /> Support the Grid
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/80">Command</h3>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><span className="text-neutral-400 flex items-center gap-2 font-mono text-xs">SYS_ADMIN: admin@uniengine.dev</span></li>
                            <li><span className="text-neutral-400 flex items-center gap-2 font-mono text-xs">TX_NODE: 0123.456.789</span></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-16 pt-8 border-t border-white/5">
                    <p className="text-xs text-neutral-500 font-mono">
                        &copy; {new Date().getFullYear()} UniEngine. Built for speed.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 border border-white/5 hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:text-emerald-400 text-neutral-400 transition-all">
                            <Github className="h-4 w-4" />
                        </Link>
                        <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-white/5 border border-white/5 hover:bg-teal-500/20 hover:border-teal-500/50 hover:text-teal-400 text-neutral-400 transition-all">
                            <Twitter className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
