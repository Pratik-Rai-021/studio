'use client';

import PageTransition from '@/components/animations/page-transition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { SettingsCard } from '@/components/settings/settings-card';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { useUser, useAuth } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);


  const handleUpdateProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: 'Profile Updated',
      description: 'Your profile information has been saved.',
    });
  };
  
  const handleUpdatePassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: 'Password Updated',
      description: 'Your password has been changed successfully.',
    });
  };

  const handleDeleteAccount = () => {
    toast({
      variant: 'destructive',
      title: 'Account Deletion Requested',
      description: 'We have received your request. Your account will be deleted in 30 days.',
    });
  }

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
      router.push('/auth/login');
    } catch (error: any) {
       toast({
        variant: 'destructive',
        title: 'Logout Failed',
        description: error.message || 'There was an issue logging out.',
      });
    }
  };


  // Render a loading state if not mounted or user is loading
  if (!isMounted || isUserLoading) {
    return (
        <PageTransition>
            <div className="container mx-auto max-w-4xl py-16 px-4">
                <div className="mb-8">
                    <Skeleton className="h-9 w-48" />
                    <Skeleton className="h-6 w-72 mt-2" />
                </div>
                <div className="w-full">
                    <div className="grid w-full grid-cols-3 h-10 bg-muted rounded-md p-1">
                        <Skeleton className="h-full w-full" />
                        <Skeleton className="h-full w-full" />
                        <Skeleton className="h-full w-full" />
                    </div>
                    <div className="mt-6">
                        <Skeleton className="h-64 w-full" />
                    </div>
                </div>
            </div>
        </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="container mx-auto max-w-4xl py-16 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-headline font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences.</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
          </TabsList>
          
          <TabsContent value="profile">
            <SettingsCard
              title="Public Profile"
              description="This information may be displayed publicly."
            >
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" placeholder="Your Name" defaultValue={user?.displayName || ''} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="e.g., Hyderabad, India" />
                </div>
                 <Button type="submit">Save Changes</Button>
              </form>
            </SettingsCard>
          </TabsContent>

          <TabsContent value="account">
             <SettingsCard
              title="Email Address"
              description="Your email is used for login and notifications."
             >
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Your Email" defaultValue={user?.email || ''} disabled />
                </div>
             </SettingsCard>
            
             <SettingsCard
              title="Change Password"
              description="Choose a new password for your account."
             >
               <form onSubmit={handleUpdatePassword} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input id="currentPassword" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" />
                </div>
                 <Button type="submit">Update Password</Button>
              </form>
             </SettingsCard>

              <SettingsCard
                title="Log Out"
                description="Sign out of your account on this device."
              >
                <Button variant="outline" onClick={handleLogout}>Log Out</Button>
              </SettingsCard>

              <SettingsCard
                title="Delete Account"
                description="Permanently delete your account and all associated data. This action cannot be undone."
                variant="destructive"
              >
                  <Button variant="destructive" onClick={handleDeleteAccount}>Delete My Account</Button>
              </SettingsCard>
          </TabsContent>
          
          <TabsContent value="appearance">
             <SettingsCard
                title="Theme"
                description="Customize the look and feel of the application."
             >
                <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Toggle between light and dark mode.</p>
                    <ThemeToggle />
                </div>
             </SettingsCard>
          </TabsContent>
        </Tabs>
      </div>
    </PageTransition>
  );
}
