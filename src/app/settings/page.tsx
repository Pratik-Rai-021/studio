'use client';
import PageTransition from '@/components/animations/page-transition';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <PageTransition>
      <div className="container mx-auto max-w-4xl py-16 px-4">
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p>This is a placeholder for the user settings page.</p>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
