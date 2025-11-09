
'use client';

import PageTransition from '@/components/animations/page-transition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';
import { DashboardSettingsCard } from '@/components/vendor/dashboard-settings-card';
import { Switch } from '@/components/ui/switch';

export default function VolunteerSettingsPage() {
  const { toast } = useToast();
  const { user } = useUser();

  const handleUpdateProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: 'Profile Updated',
      description: 'Your profile information has been saved.',
    });
  };

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-headline font-bold">Volunteer Settings</h1>
        <p className="text-muted-foreground">Manage your profile and availability.</p>
      </div>

      <Tabs defaultValue="profile" orientation="vertical" className="grid md:grid-cols-4 gap-8">
        <TabsList className="grid md:flex md:flex-col md:items-start md:justify-start h-auto bg-transparent p-0 border-none">
          <TabsTrigger value="profile" className="w-full justify-start text-base md:text-sm">Profile</TabsTrigger>
          <TabsTrigger value="availability" className="w-full justify-start text-base md:text-sm">Availability</TabsTrigger>
        </TabsList>
        
        <div className="md:col-span-3">
          <TabsContent value="profile">
            <DashboardSettingsCard
              title="Your Profile"
              description="This information will be used to match you with events."
            >
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" placeholder="Your Name" defaultValue={user?.displayName || ''} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="Your Email" defaultValue={user?.email || ''} disabled />
                </div>
                 <Button type="submit">Save Changes</Button>
              </form>
            </DashboardSettingsCard>
          </TabsContent>

          <TabsContent value="availability">
             <DashboardSettingsCard
                title="Your Availability"
                description="Let organizers know when you are available to volunteer."
              >
                <div className="flex items-center space-x-2">
                    <Switch id="availability-switch" />
                    <Label htmlFor="availability-switch">Available for new events</Label>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                    Turn this off if you are not currently looking for volunteer opportunities.
                </p>
             </DashboardSettingsCard>
          </TabsContent>
        </div>
      </Tabs>
    </PageTransition>
  );
}
