'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SettingsCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  variant?: 'default' | 'destructive';
}

export function SettingsCard({ title, description, children, variant = 'default' }: SettingsCardProps) {
  return (
    <Card className={cn(
        "mt-6",
        variant === 'destructive' && "border-destructive bg-destructive/5"
    )}>
      <CardHeader>
        <CardTitle className={cn(variant === 'destructive' && "text-destructive")}>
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
