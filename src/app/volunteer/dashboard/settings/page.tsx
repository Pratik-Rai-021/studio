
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
import { Checkbox } from '@/components/ui/checkbox';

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
        <p className="text-muted-foreground">Manage your profile, availability, and conduct settings.</p>
      </div>

      <Tabs defaultValue="identity" orientation="vertical" className="grid md:grid-cols-4 gap-8">
        <TabsList className="grid md:flex md:flex-col md:items-start md:justify-start h-auto bg-transparent p-0 border-none">
          <TabsTrigger value="identity" className="w-full justify-start text-base md:text-sm">Identity & Role</TabsTrigger>
          <TabsTrigger value="availability" className="w-full justify-start text-base md:text-sm">Availability & Location</TabsTrigger>
          <TabsTrigger value="conduct" className="w-full justify-start text-base md:text-sm">Communication & Conduct</TabsTrigger>
        </TabsList>
        
        <div className="md:col-span-3 space-y-6">
          <TabsContent value="identity">
            <DashboardSettingsCard
              title="Identity & Role"
              description="This information is required for verification."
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
                <div className="space-y-2">
                    <Label htmlFor="mobile">Mobile Number</Label>
                    <div className="flex gap-2">
                        <Input id="mobile" placeholder="99XXXXXX99" className="flex-grow" />
                        <Button variant="outline">Send OTP</Button>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="id-proof-volunteer">ID Proof</Label>
                    <Input id="id-proof-volunteer" type="file" />
                    <p className="text-xs text-muted-foreground">Upload your Aadhaar or College ID for verification.</p>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="emergency-contact-volunteer">Emergency Contact</Label>
                    <Input id="emergency-contact-volunteer" placeholder="Enter a contact number for emergencies" />
                </div>
                 <Button type="submit">Save Changes</Button>
              </form>
            </DashboardSettingsCard>
          </TabsContent>

          <TabsContent value="availability">
             <DashboardSettingsCard
                title="Availability & Location"
                description="Let organizers know when and where you are available to volunteer."
              >
                <div className="space-y-6">
                    <div className="flex items-center space-x-2">
                        <Switch id="availability-switch" />
                        <Label htmlFor="availability-switch">Available for new events</Label>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="working-hours">Preferred Working Hours</Label>
                        <Input id="working-hours" placeholder="e.g., 9 AM - 5 PM, Weekends" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="zones">Preferred Zones</Label>
                        <Input id="zones" placeholder="e.g., Gachibowli, Jubilee Hills, Secunderabad" />
                    </div>
                     <div className="flex items-start space-x-3 pt-2">
                        <Checkbox id="shift-terms" required />
                        <label htmlFor="shift-terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            I accept the shift assignment terms and conditions.
                        </label>
                    </div>
                </div>
             </DashboardSettingsCard>
          </TabsContent>
          
          <TabsContent value="conduct">
             <DashboardSettingsCard
                title="Communication & Conduct"
                description="Agree to our platform rules for a safe and respectful environment."
              >
                <div className="space-y-4">
                    <div className="flex items-start space-x-3 rounded-md border p-4">
                        <Checkbox id="code-of-conduct" required />
                        <label htmlFor="code-of-conduct" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            I accept the Volunteer Code of Conduct.
                        </label>
                    </div>
                    <div className="flex items-start space-x-3 rounded-md border p-4">
                        <Checkbox id="comm-only" required />
                        <label htmlFor="comm-only" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                           I agree to use platform-only communication for event coordination.
                        </label>
                    </div>
                    <div className="flex items-start space-x-3 rounded-md border p-4">
                        <Checkbox id="feedback-consent" required />
                        <label htmlFor="feedback-consent" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                           I consent to the feedback and rating system from event organizers.
                        </label>
                    </div>
                     <div className="flex items-center space-x-3 pt-4">
                        <Switch id="app-notifications-volunteer" defaultChecked/>
                        <Label htmlFor="app-notifications-volunteer">Enable App Notifications for event updates</Label>
                    </div>
                </div>
              </DashboardSettingsCard>
          </TabsContent>

        </div>
      </Tabs>
    </PageTransition>
  );
}
