"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, IndianRupee } from "lucide-react";

export default function DonatePage() {
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        // You can add a toast notification here to confirm the copy
    };

    const donationAmounts = [500, 1000, 2500, 5000];

    return (
        <div className="container py-12 md:py-20 px-4 md:px-6 animate-fadeIn">
            <div className="max-w-4xl mx-auto">
                <div className="text-center space-y-4 mb-12">
                    <h1 className="text-4xl font-headline font-bold text-primary sm:text-5xl md:text-6xl">Support Our Mission</h1>
                    <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl font-body">
                        Your generous donation empowers us to continue providing free, quality education to those in need. Every contribution, big or small, makes a difference.
                    </p>
                </div>

                {/* Donation Amount Selection */}
                <Card className="shadow-lg mb-12">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center"><IndianRupee className="mr-2"/>Choose a Donation Amount</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 font-body">
                        {donationAmounts.map((amount) => (
                            <Button key={amount} variant="outline" className="flex items-center justify-center text-lg h-24">
                                <IndianRupee className="mr-1" /> {amount}
                            </Button>
                        ))}
                    </CardContent>
                </Card>

                {/* Bank Transfer Details */}
                <Card className="shadow-lg mb-12">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Direct Bank Transfer</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6 font-body">
                        <p className="text-muted-foreground">
                            You can also make a direct bank transfer to our account in India. Please use your name as a reference.
                        </p>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-primary/5 rounded-md">
                                <div>
                                    <p className="font-semibold">Account Name:</p>
                                    <p>EduBridge Connect Foundation</p>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => copyToClipboard('EduBridge Connect Foundation')}>
                                    <Copy className="size-4" />
                                </Button>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-primary/5 rounded-md">
                                <div>
                                    <p className="font-semibold">Bank Name:</p>
                                    <p>State Bank of India</p>
                                </div>
                                 <Button variant="ghost" size="icon" onClick={() => copyToClipboard('State Bank of India')}>
                                    <Copy className="size-4" />
                                </Button>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-primary/5 rounded-md">
                                <div>
                                    <p className="font-semibold">Account Number:</p>
                                    <p>9876543210</p>
                                </div>
                                 <Button variant="ghost" size="icon" onClick={() => copyToClipboard('9876543210')}>
                                    <Copy className="size-4" />
                                </Button>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-primary/5 rounded-md">
                                <div>
                                    <p className="font-semibold">IFSC Code:</p>
                                    <p>SBIN0000123</p>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => copyToClipboard('SBIN0000123')}>
                                    <Copy className="size-4" />
                                </Button>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground text-center pt-4">
                            For any questions regarding donations, please feel free to <a href="/#contact" className="text-primary underline">contact us</a>.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
