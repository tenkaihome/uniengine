"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Zap, QrCode, ExternalLink, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "sonner";

// -----------------------------------------------
// Donation methods configuration
// Update these links when you have real payment URLs
// -----------------------------------------------
const DONATE_METHODS = [
    {
        id: "donate",
        name: "Buy me a coffee",
        link: "https://abc.paypal.com/demo",   // TODO: replace with real donate link
        color: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
        borderColor: "border-emerald-500/30",
    },
];

// ---------- QR Popup for a single method ----------
function QrPopup({
    method,
    open,
    onClose,
}: {
    method: (typeof DONATE_METHODS)[0];
    open: boolean;
    onClose: () => void;
}) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(method.link);
        setCopied(true);
        toast.success("Link copied!");
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-sm text-center bg-zinc-950 border-white/10 text-white">
                <DialogHeader className="items-center">
                    <DialogTitle className={`flex items-center gap-2 ${method.color}`}>
                        <QrCode className="h-5 w-5" />
                        Scan to Donate via {method.name}
                    </DialogTitle>
                    <DialogDescription className="text-neutral-400">
                        Scan the QR code or click the link below to allocate resources.
                    </DialogDescription>
                </DialogHeader>

                {/* QR Code */}
                <div className="flex justify-center py-2">
                    <div className="p-4 bg-white rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.2)] inline-block">
                        <QRCodeSVG
                            value={method.link}
                            size={180}
                            bgColor="#ffffff"
                            fgColor="#000000"
                            level="H"
                        />
                    </div>
                </div>


                {/* Action buttons */}
                <div className="flex gap-2 mt-1">
                    <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-2 border-white/20 text-white hover:bg-white/10 bg-transparent"
                        onClick={handleCopy}
                    >
                        {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                        {copied ? "Copied!" : "Copy Link"}
                    </Button>
                    <Button
                        asChild
                        size="sm"
                        className={`flex-1 gap-2 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 border-0 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]`}
                    >
                        <a href={method.link} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                            Open Payment Page
                        </a>
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

// ---------- Main Donate Modal (full overview with all methods) ----------
export function DonateModal({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const [qrTarget, setQrTarget] = useState<(typeof DONATE_METHODS)[0] | null>(null);

    return (
        <>
            <Dialog open={open} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-md bg-zinc-950 border-white/10 text-white">
                    <DialogHeader className="items-center text-center">
                        <DialogTitle className="flex items-center gap-2 text-xl font-black">
                            <Zap className="h-6 w-6 text-emerald-400 fill-emerald-400/20" />
                            Buy Me a Coffee ☕
                        </DialogTitle>
                        <DialogDescription className="text-center text-neutral-400">
                            If you find these modules critical to your workflow, consider allocating resources to keep our server nodes online.
                        </DialogDescription>
                    </DialogHeader>

                    {/* QR preview (first method as default) */}
                    <div className="flex justify-center py-1">
                        <div className="p-4 bg-white rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.2)] inline-block">
                            <QRCodeSVG
                                value={DONATE_METHODS[0].link}
                                size={160}
                                bgColor="#ffffff"
                                fgColor="#000000"
                                level="H"
                            />
                        </div>
                    </div>

                    {/* Method cards */}
                    <div className="space-y-3">
                        {DONATE_METHODS.map((method) => (
                            <div
                                key={method.id}
                                className={`flex items-center justify-between p-3 rounded-xl border ${method.bgColor} ${method.borderColor}`}
                            >
                                <div className="space-y-0.5">
                                    <p className={`font-semibold text-sm ${method.color}`}>{method.name}</p>
                                </div>
                                <div className="flex flex-col gap-2 ml-4">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="gap-1.5 text-xs h-8 border-white/20 text-white hover:bg-white/10 bg-transparent"
                                        onClick={() => { onClose(); setQrTarget(method); }}
                                    >
                                        <QrCode className="h-3.5 w-3.5" />
                                        Show Code
                                    </Button>
                                    <Button
                                        asChild
                                        size="sm"
                                        className="gap-1.5 text-xs h-8 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 border-0 text-white"
                                    >
                                        <a href={method.link} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="h-3.5 w-3.5" />
                                            Donate
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </DialogContent>
            </Dialog>

            {/* Per-method QR popup */}
            {qrTarget && (
                <QrPopup
                    method={qrTarget}
                    open={!!qrTarget}
                    onClose={() => setQrTarget(null)}
                />
            )}
        </>
    );
}

// ---------- Inline donate card for homepage (no modal) ----------
export function DonateInlineCard() {
    const [qrTarget, setQrTarget] = useState<(typeof DONATE_METHODS)[0] | null>(null);

    return (
        <>
            <div className="flex flex-wrap justify-center gap-4 relative z-10 text-left w-full">
                {DONATE_METHODS.map((method) => (
                    <div
                        key={method.id}
                        className="bg-zinc-900/80 backdrop-blur-sm p-4 rounded-xl border border-white/10 space-y-2 hover:border-emerald-500/30 transition-colors"
                    >
                        <p className={`font-bold ${method.color}`}>{method.name}</p>

                        {/* Action row */}
                        <div className="flex items-center gap-2 pt-1">
                            <a
                                href={method.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 ${method.color} hover:opacity-80 transition-opacity`}
                            >
                                <ExternalLink className="h-3.5 w-3.5" />
                                Pay Now
                            </a>
                            <Button
                                variant="outline"
                                size="sm"
                                className="ml-auto gap-1.5 text-xs h-7 px-2 border-white/20 text-white hover:bg-white/10 bg-transparent"
                                onClick={() => setQrTarget(method)}
                            >
                                <QrCode className="h-3 w-3" />
                                QR Code
                            </Button>
                        </div>
                    </div>
                ))}
            </div>

            {qrTarget && (
                <QrPopup
                    method={qrTarget}
                    open={!!qrTarget}
                    onClose={() => setQrTarget(null)}
                />
            )}
        </>
    );
}
