
'use client';

import PageTransition from '@/components/animations/page-transition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { DashboardSettingsCard } from '@/components/vendor/dashboard-settings-card';
import { Textarea } from '@/components/ui/textarea';
import { useUser } from '@/firebase';

export default function VendorSettingsPage() {
  const { toast } = useToast();
  const { user } = useUser();

  const handleUpdateProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: 'Profile Updated',
      description: 'Your business profile has been saved.',
    });
  };
  
  const handleUpdatePayouts = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: 'Payout Details Updated',
      description: 'Your bank details have been saved successfully.',
    });
  };

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-headline font-bold">Vendor Settings</h1>
        <p className="text-muted-foreground">Manage your business profile and payout details.</p>
      </div>

      <Tabs defaultValue="profile" orientation="vertical" className="grid md:grid-cols-4 gap-8">
        <TabsList className="grid md:flex md:flex-col md:items-start md:justify-start h-auto bg-transparent p-0 border-none">
          <TabsTrigger value="profile" className="w-full justify-start text-base md:text-sm">Business Profile</TabsTrigger>
          <TabsTrigger value="payouts" className="w-full justify-start text-base md:text-sm">Payouts</TabsTrigger>
          <TabsTrigger value="compliance" className="w-full justify-start text-base md:text-sm">Compliance</TabsTrigger>
        </TabsList>
        
        <div className="md:col-span-3">
          <TabsContent value="profile">
            <DashboardSettingsCard
              title="Business Profile"
              description="This information will be displayed on your public vendor page."
            >
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input id="businessName" placeholder="Your Business Name" defaultValue="Deccan Catering Services" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessEmail">Business Email</Label>
                  <Input id="businessEmail" type="email" placeholder="your@business.com" defaultValue={user?.email || ''} disabled />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="description">Business Description</Label>
                  <Textarea id="description" placeholder="Describe your services..." rows={5} />
                </div>
                 <Button type="submit">Save Changes</Button>
              </form>
            </DashboardSettingsCard>
          </TabsContent>

          <TabsContent value="payouts">
            <DashboardSettingsCard
              title="Payout Details"
              description="Add your bank account details to receive payouts from BookWise."
            >
              <form onSubmit={handleUpdatePayouts} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="accountHolder">Account Holder Name</Label>
                  <Input id="accountHolder" placeholder="e.g., Deccan Services Pvt Ltd" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accountNumber">Bank Account Number</Label>
                  <Input id="accountNumber" placeholder="Your account number" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ifscCode">IFSC Code</Label>
                  <Input id="ifscCode" placeholder="Your bank's IFSC code" />
                </div>
                 <Button type="submit">Save Bank Details</Button>
              </form>
            </DashboardSettingsCard>
          </TabsContent>
          
          <TabsContent value="compliance">
            <DashboardSettingsCard
                title="Compliance Documents"
                description="Upload required documents for verification."
            >
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="gst-cert">GST Certificate</Label>
                        <Input id="gst-cert" type="file" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="id-proof">Business License / ID Proof</Label>
                        <Input id="id-proof" type="file" />
                    </div>
                    <Button>Upload Documents</Button>
                </div>
            </DashboardSettingsCard>
          </TabsContent>
        </div>
      </Tabs>
    </PageTransition>
  );
}
