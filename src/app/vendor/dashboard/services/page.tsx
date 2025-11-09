'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const demoServices = [
    {
        name: "Full-Day Wedding Photography",
        category: "Media",
        price: 50000,
        status: "Active",
    },
    {
        name: "DJ for Corporate Events",
        category: "Entertainment",
        price: 20000,
        status: "Active",
    },
    {
        name: "Multi-Cuisine Buffet (100 guests)",
        category: "Catering",
        price: 80000,
        status: "Inactive",
    }
];

export default function VendorServicesPage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold font-headline">Manage Your Services</h1>
                    <p className="text-muted-foreground">Add, edit, or remove the services you offer.</p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add New Service
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {demoServices.map((service, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <CardTitle>{service.name}</CardTitle>
                                <Badge variant={service.status === 'Active' ? 'default' : 'secondary'}>{service.status}</Badge>
                            </div>
                            <CardDescription>{service.category}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-2xl font-bold">₹{service.price.toLocaleString('en-IN')}</p>
                            <p className="text-sm text-muted-foreground">Starting Price</p>
                        </CardContent>
                        <CardFooter className="flex gap-2">
                            <Button variant="outline" className="w-full">
                                <Edit className="mr-2 h-4 w-4" /> Edit
                            </Button>
                            <Button variant="destructive" className="w-full">
                                <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
                 <Card className="flex flex-col items-center justify-center border-dashed border-2 min-h-[260px]">
                    <CardHeader className="text-center">
                        <CardTitle>Add a New Service</CardTitle>
                        <CardDescription>Expand your offerings to attract more customers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" /> Create Service
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
