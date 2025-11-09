'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import OnboardingChecklist from "@/components/vendor/onboarding-checklist";
import TermsAndConditions from "@/components/vendor/terms-conditions";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Shield, Banknote, History } from "lucide-react";

const complianceBadges = [
    { title: "ID Verified", icon: CheckCircle, earned: true },
    { title: "GST Registered", icon: Banknote, earned: false },
    { title: "Bank Linked", icon: Shield, earned: true },
    { title: "No Breach History", icon: History, earned: true },
];

export default function VendorDashboardPage() {
    const upcomingBookings = 5;
    const pendingPayout = 25000;
    const newLeads = 12;
    const rating = 4.8;
    
    return (
        <div className="grid gap-6 md:gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Welcome to your Dashboard!</CardTitle>
                        <CardDescription>Here's a quick overview of your account status and upcoming tasks.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* Placeholder for stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                            <div>
                                <p className="text-2xl font-bold">{upcomingBookings}</p>
                                <p className="text-sm text-muted-foreground">Upcoming</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold">₹{pendingPayout.toLocaleString('en-IN')}</p>
                                <p className="text-sm text-muted-foreground">Payout</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{newLeads}</p>
                                <p className="text-sm text-muted-foreground">New Leads</p>
                            </div>
                             <div>
                                <p className="text-2xl font-bold">{rating}/5</p>
                                <p className="text-sm text-muted-foreground">Rating</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                
                <Card>
                     <CardHeader>
                        <CardTitle className="font-headline">Compliance Status</CardTitle>
                        <CardDescription>Earn badges by completing verification steps. More badges increase user trust.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2 sm:gap-4">
                       {complianceBadges.map(badge => (
                           <Badge key={badge.title} variant={badge.earned ? "default" : "outline"} className="py-2 px-3 sm:px-4 text-xs sm:text-sm">
                               <badge.icon className={`mr-2 h-4 w-4 ${badge.earned ? '' : 'text-muted-foreground'}`} />
                               {badge.title}
                           </Badge>
                       ))}
                    </CardContent>
                </Card>
                
                <TermsAndConditions />

            </div>

            <div className="lg:col-span-1 space-y-6 md:space-y-8">
                <OnboardingChecklist />
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Important Dates</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                        <div className="flex justify-between">
                            <span>Wedding Photography</span>
                            <span className="font-medium">Nov 25, 2024</span>
                        </div>
                         <div className="flex justify-between text-muted-foreground">
                            <span className="pl-4">Cancellation Deadline</span>
                            <span className="font-medium text-orange-500">Nov 23, 2024</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Corporate Event</span>
                            <span className="font-medium">Dec 02, 2024</span>
                        </div>
                         <div className="flex justify-between text-muted-foreground">
                            <span className="pl-4">Payment Release</span>
                            <span className="font-medium text-green-500">Dec 04, 2024</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
