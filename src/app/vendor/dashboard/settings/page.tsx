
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
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CATEGORIES } from '@/lib/constants';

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
        <p className="text-muted-foreground">Manage your business profile, compliance, and platform settings.</p>
      </div>

      <Tabs defaultValue="identity" orientation="vertical" className="grid md:grid-cols-5 gap-8">
        <TabsList className="grid md:flex md:flex-col md:items-start md:justify-start h-auto bg-transparent p-0 border-none md:col-span-1">
          <TabsTrigger value="identity" className="w-full justify-start text-base md:text-sm">Account & Identity</TabsTrigger>
          <TabsTrigger value="portfolio" className="w-full justify-start text-base md:text-sm">Portfolio</TabsTrigger>
          <TabsTrigger value="payouts" className="w-full justify-start text-base md:text-sm">Payment & Compliance</TabsTrigger>
          <TabsTrigger value="communication" className="w-full justify-start text-base md:text-sm">Communication</TabsTrigger>
          <TabsTrigger value="safety" className="w-full justify-start text-base md:text-sm">Trust & Safety</TabsTrigger>
        </TabsList>
        
        <div className="md:col-span-4">
          <TabsContent value="identity">
            <DashboardSettingsCard
              title="Account & Identity"
              description="This information is required for verification and is not all public."
            >
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input id="businessName" placeholder="Your Business Name" defaultValue="Deccan Catering Services" />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="serviceCategory">Service Category</Label>
                     <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your main service" />
                        </SelectTrigger>
                        <SelectContent>
                            {CATEGORIES.map(cat => (
                                <SelectItem key={cat.id} value={cat.id}>{cat.title}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessEmail">Business Email</Label>
                  <Input id="businessEmail" type="email" placeholder="your@business.com" defaultValue={user?.email || ''} disabled />
                  <p className="text-xs text-muted-foreground">Used for Razorpay and admin communication.</p>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="mobile">Mobile Number</Label>
                    <div className="flex gap-2">
                        <Input id="mobile" placeholder="99XXXXXX99" className="flex-grow" />
                        <Button variant="outline">Send OTP</Button>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="id-proof">Government-issued ID</Label>
                    <Input id="id-proof" type="file" />
                    <p className="text-xs text-muted-foreground">Upload your Aadhaar, PAN, or GSTIN document for verification.</p>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="description">Business Description</Label>
                  <Textarea id="description" placeholder="Describe your services, what makes you unique..." rows={5} />
                </div>
                 <Button type="submit">Save Changes</Button>
              </form>
            </DashboardSettingsCard>
          </TabsContent>

          <TabsContent value="portfolio">
             <DashboardSettingsCard
                title="Service Portfolio"
                description="Upload photos of your work. High-quality images attract more customers."
            >
                 <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="portfolio-images">Upload Photos or Portfolio</Label>
                        <Input id="portfolio-images" type="file" multiple />
                    </div>
                    <Button>Upload Media</Button>
                </div>
            </DashboardSettingsCard>
          </TabsContent>

          <TabsContent value="payouts">
            <DashboardSettingsCard
              title="Payout & Banking Details"
              description="Add your bank account details to receive payouts from EventDeck."
            >
              <form onSubmit={handleUpdatePayouts} className="space-y-6">
                <div className="space-y-4 p-4 border rounded-md bg-secondary/50">
                    <h4 className="font-semibold">Razorpay Integration</h4>
                    <p className="text-sm text-muted-foreground">Link your Razorpay account to receive payments automatically. If you don't have one, you'll be guided to create one.</p>
                    <Button>Link Razorpay Account</Button>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="accountHolder">Account Holder Name</Label>
                        <Input id="accountHolder" placeholder="e.g., Deccan Services Pvt Ltd" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="accountNumber">Bank Account Number</Label>
                        <Input id="accountNumber" placeholder="Your account number" />
                    </div>
                 </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="ifscCode">IFSC Code</Label>
                        <Input id="ifscCode" placeholder="Your bank's IFSC code" />
                    </div>
                    <div className="space-y-2">
                        <Label>GST Status</Label>
                         <RadioGroup defaultValue="exempt" className="flex items-center gap-4 pt-2">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="registered" id="gst-registered" />
                                <Label htmlFor="gst-registered">Registered</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="exempt" id="gst-exempt" />
                                <Label htmlFor="gst-exempt">Exempt</Label>
                            </div>
                        </RadioGroup>
                    </div>
                </div>
                 <Button type="submit">Save Bank Details</Button>
              </form>
            </DashboardSettingsCard>
            <DashboardSettingsCard
                title="Vendor Agreement"
                description="You must agree to the platform policies to operate."
            >
                <div className="flex items-start space-x-3 mt-4">
                    <Checkbox id="vendor-agreement" />
                    <div className="grid gap-1.5 leading-none">
                    <label htmlFor="vendor-agreement" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        I accept the vendor agreement and platform policies.
                    </label>
                    <p className="text-sm text-muted-foreground">
                        You can review the full <a href="/terms" className="text-primary underline">Terms & Conditions here</a>.
                    </p>
                    </div>
                </div>
            </DashboardSettingsCard>
          </TabsContent>

          <TabsContent value="communication">
            <DashboardSettingsCard
              title="Communication Settings"
              description="Control how you receive notifications and interact on the platform."
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Call & Message Settings</Label>
                  <div className="flex items-start space-x-3 rounded-md border p-4">
                    <Checkbox id="call-masking" defaultChecked disabled />
                    <div className="grid gap-1.5 leading-none">
                      <label htmlFor="call-masking" className="text-sm font-medium leading-none">
                        Enable Call Masking
                      </label>
                      <p className="text-sm text-muted-foreground">
                        This is mandatory to protect your privacy and is enabled by default.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3 rounded-md border p-4">
                    <Checkbox id="comm-clause" required />
                    <div className="grid gap-1.5 leading-none">
                      <label htmlFor="comm-clause" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        Agree to Platform-Only Communication
                      </label>
                      <p className="text-sm text-muted-foreground">
                        I agree to keep all booking-related communication within the EventDeck platform.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Notification Preferences</Label>
                  <div className="flex flex-col space-y-2 rounded-md border p-4">
                    <div className="flex items-center space-x-3">
                      <Checkbox id="email-notifs" defaultChecked />
                      <Label htmlFor="email-notifs">Email Notifications</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox id="sms-notifs" />
                      <Label htmlFor="sms-notifs">SMS Alerts</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox id="app-notifs" defaultChecked />
                      <Label htmlFor="app-notifs">App Push Notifications</Label>
                    </div>
                  </div>
                </div>
                <Button>Save Notification Settings</Button>
              </div>
            </DashboardSettingsCard>
          </TabsContent>
          
          <TabsContent value="safety">
            <DashboardSettingsCard
                title="Trust & Safety"
                description="These settings are compulsory for ensuring a secure environment for all users."
            >
                <div className="space-y-4">
                    <div className="flex items-start space-x-3 rounded-md border p-4">
                        <Checkbox id="damage-clause" required />
                        <label htmlFor="damage-clause" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Accept Damage Liability Clause
                        </label>
                    </div>
                    <div className="flex items-start space-x-3 rounded-md border p-4">
                        <Checkbox id="dispute-terms" required />
                        <label htmlFor="dispute-terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Agree to Dispute Resolution Terms
                        </label>
                    </div>
                    <div className="flex items-start space-x-3 rounded-md border p-4">
                        <Checkbox id="breach-detection" required />
                        <div className="grid gap-1.5 leading-none">
                        <label htmlFor="breach-detection" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Consent to Monitoring for Breach Detection
                        </label>
                        <p className="text-sm text-muted-foreground">
                            You agree that user-vendor communications may be analyzed by an LLM to detect policy breaches.
                        </p>
                        </div>
                    </div>
                    <div className="space-y-2 pt-4">
                        <Label htmlFor="emergency-contact">Emergency Contact</Label>
                        <Input id="emergency-contact" placeholder="Enter a contact number for urgent escalations" />
                    </div>
                    <Button>Save Trust & Safety Settings</Button>
                </div>
            </DashboardSettingsCard>
          </TabsContent>
        </div>
      </Tabs>
    </PageTransition>
  );
}
