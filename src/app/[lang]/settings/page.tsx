
'use client';

import { useState } from 'react';
import { useUser, useAuth } from '@/firebase';
import { updateProfile } from 'firebase/auth';
import { AppHeader } from '@/components/layout/app-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Camera, Loader2 } from 'lucide-react';
import { HelpTooltip } from '@/components/ui/help-tooltip';

function SettingsPage() {
  const { user, loading } = useUser();
  const auth = useAuth();
  const { toast } = useToast();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [isSaving, setIsSaving] = useState(false);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    return name.substring(0, 2).toUpperCase();
  };

  const handleSave = async () => {
    if (!user || !auth) return;
    setIsSaving(true);
    try {
      await updateProfile(user, { displayName });
      toast({
        title: 'Profile Updated',
        description: 'Your changes have been saved.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: error.message,
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col h-screen">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 flex items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <AppHeader />
      <main className="flex-1 overflow-y-auto p-4 lg:p-6">
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold font-headline">Settings</h1>
                <p className="text-muted-foreground">Manage your profile and application settings.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>User Profile</CardTitle>
                    <CardDescription>This information will be displayed on your profile.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                     <div className="flex items-center gap-4">
                        <div className="relative">
                            <Avatar className="h-20 w-20">
                                <AvatarImage src={user?.photoURL || ''} data-ai-hint="person portrait" />
                                <AvatarFallback className="text-2xl">{getInitials(user?.displayName || user?.email)}</AvatarFallback>
                            </Avatar>
                            <Button size="icon" variant="outline" className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 border-2">
                                <Camera className="h-4 w-4"/>
                            </Button>
                        </div>
                        <div>
                            <p className="text-lg font-semibold">{user?.displayName || 'User'}</p>
                            <p className="text-muted-foreground">{user?.email}</p>
                        </div>
                     </div>
                    <div className="space-y-2">
                        <Label htmlFor="displayName">Display Name</Label>
                        <Input 
                            id="displayName" 
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            placeholder="e.g., John Doe"
                        />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" value={user?.email || ''} disabled />
                    </div>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Changes
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Role-Based Access</CardTitle>
                        <CardDescription>Your current role determines your permissions.</CardDescription>
                    </div>
                     <HelpTooltip>
                        This section shows your assigned role. Different roles have access to different features and settings.
                      </HelpTooltip>
                </CardHeader>
                 <CardContent>
                    <p className="text-lg font-semibold">Your Role: <span className="text-primary">Manager</span></p>
                    <p className="text-sm text-muted-foreground mt-2">As a manager, you can approve bids, manage orders, and view sales team performance. You do not have access to Super Admin platform settings.</p>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}

export default SettingsPage;
