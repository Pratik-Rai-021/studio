
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DashboardSettingsCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  variant?: 'default' | 'destructive';
}

export function DashboardSettingsCard({ title, description, children, variant = 'default' }: DashboardSettingsCardProps) {
  return (
    <Card className={cn(
        variant === 'destructive' && "border-destructive bg-destructive/5"
    )}>
      <CardHeader>
        <CardTitle className={cn(
            "text-xl font-headline",
            variant === 'destructive' && "text-destructive"
        )}>
            {title}
        </CardTitle>
        <CardDescription className={cn(variant === 'destructive' && "text-destructive/80")}>
            {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}
