"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTeamStore } from "@/lib/store/useTeamStore";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Palette,
  GitBranch,
  Save,
  Check,
} from "lucide-react";

export default function SettingsPage() {
  const { user } = useTeamStore();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <>
      <Header />
      <main className="flex-1 bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Settings</h1>
            <p className="text-slate-600">
              Manage your account and application preferences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Settings Navigation */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-4">
                  <nav className="space-y-1">
                    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-50 text-sky-700 font-medium">
                      <User className="h-4 w-4" />
                      Profile
                    </button>
                    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">
                      <Bell className="h-4 w-4" />
                      Notifications
                    </button>
                    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">
                      <Shield className="h-4 w-4" />
                      Security
                    </button>
                    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">
                      <Palette className="h-4 w-4" />
                      Appearance
                    </button>
                    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">
                      <GitBranch className="h-4 w-4" />
                      Git Integration
                    </button>
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Settings Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Profile Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>
                    Update your account profile information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium block mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.name}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-2">
                        Role
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.role}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-2">
                      Bio
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about yourself..."
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Git Configuration */}
              <Card>
                <CardHeader>
                  <CardTitle>Git Configuration</CardTitle>
                  <CardDescription>
                    Configure your Git workflow preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium block mb-2">
                        Git Username
                      </label>
                      <input
                        type="text"
                        placeholder="your-username"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-2">
                        Default Branch
                      </label>
                      <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500">
                        <option>develop</option>
                        <option>main</option>
                        <option>master</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-slate-300 rounded"
                      />
                      <div>
                        <p className="font-medium">Auto-fetch branches</p>
                        <p className="text-sm text-slate-600">
                          Automatically fetch remote branches on startup
                        </p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-slate-300 rounded"
                      />
                      <div>
                        <p className="font-medium">Require PR reviews</p>
                        <p className="text-sm text-slate-600">
                          Mandate code reviews before merging
                        </p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-slate-300 rounded"
                      />
                      <div>
                        <p className="font-medium">Delete merged branches</p>
                        <p className="text-sm text-slate-600">
                          Automatically delete branches after merge
                        </p>
                      </div>
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>
                    Choose what updates you want to receive
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-slate-300 rounded"
                    />
                    <div>
                      <p className="font-medium">Pull Request updates</p>
                      <p className="text-sm text-slate-600">
                        When someone reviews or comments on your PRs
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-slate-300 rounded"
                    />
                    <div>
                      <p className="font-medium">Team activity</p>
                      <p className="text-sm text-slate-600">
                        When team members push commits or merge PRs
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-slate-300 rounded"
                    />
                    <div>
                      <p className="font-medium">Daily digest</p>
                      <p className="text-sm text-slate-600">
                        Receive a daily summary of team activity
                      </p>
                    </div>
                  </label>
                </CardContent>
              </Card>

              {/* Save Button */}
              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button onClick={handleSave} className="gap-2">
                  {saved ? (
                    <>
                      <Check className="h-4 w-4" />
                      Saved!
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
