'use client';

import { DashboardLayout } from '@/components/DashboardLayout';
import { useSettings } from '@/contexts/SettingsContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import { Settings as SettingsIcon } from 'lucide-react';

export default function SettingsPage() {
  const { settings, updateSettings } = useSettings();

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <DashboardLayout>
      <Toaster />
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Configure your POS system preferences
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Store Information</CardTitle>
            <CardDescription>
              Basic information about your restaurant
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="storeName">Store Name</Label>
              <Input
                id="storeName"
                value={settings.storeName}
                onChange={(e) =>
                  updateSettings({ storeName: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Input
                id="currency"
                value={settings.currency}
                onChange={(e) =>
                  updateSettings({ currency: e.target.value })
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tax Configuration</CardTitle>
            <CardDescription>
              Set the tax rate for your region
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="taxRate">Tax Rate (%)</Label>
              <Input
                id="taxRate"
                type="number"
                step="0.01"
                value={(settings.taxRate * 100).toFixed(2)}
                onChange={(e) =>
                  updateSettings({
                    taxRate: parseFloat(e.target.value) / 100,
                  })
                }
              />
              <p className="text-sm text-muted-foreground">
                Current rate: {(settings.taxRate * 100).toFixed(2)}%
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>External Orders</CardTitle>
            <CardDescription>
              Simulate orders from delivery platforms like Uber Eats
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
              <div className="space-y-1">
                <Label htmlFor="externalOrders" className="cursor-pointer">
                  Enable External Orders
                </Label>
                <p className="text-sm text-muted-foreground">
                  Receive simulated orders from delivery platforms
                </p>
              </div>
              <Switch
                id="externalOrders"
                checked={settings.enableExternalOrders}
                onCheckedChange={(checked) =>
                  updateSettings({ enableExternalOrders: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-muted">
              <div className="space-y-1">
                <Label htmlFor="soundEnabled" className="cursor-pointer">
                  Sound Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Play sound when new orders arrive
                </p>
              </div>
              <Switch
                id="soundEnabled"
                checked={settings.soundEnabled}
                onCheckedChange={(checked) =>
                  updateSettings({ soundEnabled: checked })
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
            <CardDescription>
              Irreversible actions that affect your data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
              <h4 className="font-semibold text-destructive mb-2">
                Reset All Data
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                This will delete all orders, products, and categories. This action
                cannot be undone.
              </p>
              <Button
                variant="destructive"
                onClick={() => {
                  if (
                    confirm(
                      'Are you sure you want to reset all data? This cannot be undone!'
                    )
                  ) {
                    localStorage.clear();
                    window.location.reload();
                  }
                }}
              >
                Reset All Data
              </Button>
            </div>
          </CardContent>
        </Card>

        <Button onClick={handleSave} className="w-full">
          <SettingsIcon className="h-5 w-5 mr-2" />
          Save Settings
        </Button>
      </div>
    </DashboardLayout>
  );
}
