'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Upload, DollarSign, Calendar, FileText, Banknote } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const checklistItems = [
  { id: 'id-proof', label: 'Upload ID & Business License', icon: Upload, completed: true },
  { id: 'services', label: 'Add Service Categories & Pricing', icon: DollarSign, completed: true },
  { id: 'availability', label: 'Set Availability Calendar', icon: Calendar, completed: false },
  { id: 'terms', label: 'Accept Platform Terms & Conditions', icon: FileText, completed: false },
  { id: 'razorpay', label: 'Enable Razorpay Payout Integration', icon: Banknote, completed: false },
];

export default function OnboardingChecklist() {
  const [items, setItems] = useState(checklistItems);
  
  const completedCount = items.filter(item => item.completed).length;
  const progress = (completedCount / items.length) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Onboarding Checklist</CardTitle>
        <CardDescription>Complete these steps to start receiving bookings.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Progress value={progress} className="h-2 mb-4" />
          {items.map((item) => (
            <div
              key={item.id}
              className={`flex items-center p-3 rounded-md transition-colors ${
                item.completed ? 'bg-secondary' : ''
              }`}
            >
              {item.completed ? (
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-3" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground mr-3" />
              )}
              <Label
                htmlFor={item.id}
                className={`flex-grow ${
                  item.completed ? 'text-muted-foreground line-through' : ''
                }`}
              >
                {item.label}
              </Label>
              {!item.completed && <Button variant="ghost" size="sm">Go</Button>}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
