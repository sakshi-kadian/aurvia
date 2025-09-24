"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  Users,
  Calendar,
  Search,
  Bell,
  Settings,
  LogOut,
  Home,
  MessageCircle,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

const DashboardTab = dynamic(() => import("./tabs/clubDashboard"));
const MembersTab = dynamic(() => import("./tabs/members"));
const EventsTab = dynamic(() => import("./tabs/events"));
const MessageTab = dynamic(() => import("./tabs/message"));
const AnalyticsTab = dynamic(() => import("./tabs/analytics"));

type TabType = "dashboard" | "members" | "events" | "message" | "analytics";

export default function ClubDashboardPage() {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const router = useRouter();

  const tabs: { id: TabType; label: string; icon: React.ElementType }[] = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "members", label: "Members", icon: Users },
    { id: "events", label: "Events", icon: Calendar },
    { id: "message", label: "Message", icon: MessageCircle },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardTab />;
      case "members":
        return <MembersTab />;
      case "events":
        return <EventsTab />;
      case "message":
        return <MessageTab />;
      case "analytics":
        return <AnalyticsTab />;
      default:
        return <DashboardTab />;
    }
  };

  const handleLogout = async () => {
    try {
      console.log("Logging out...");
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-amber-50/40 to-orange-50/30">
      {/* Top Navigation */}
      <nav className="bg-white/90 backdrop-blur-lg border-b border-amber-200/40 shadow-lg">
        <div className="container mx-auto flex flex-wrap items-center justify-between px-4 py-3 md:px-6">
          {/* Logo */}
          <div className="flex flex-col justify-center cursor-pointer min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold text-orange-400 leading-none">
              Aurvia
            </h1>
            <p className="text-sm md:text-xs text-purple-600 font-medium">
              Club Admin
            </p>
          </div>

          {/* Tabs */}
          <div className="flex-1 flex flex-wrap justify-center gap-2 mt-2 md:mt-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 min-w-[70px] text-center flex-shrink-0 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 text-white shadow-lg"
                    : "text-orange-700 hover:text-orange-900 hover:bg-orange-100/60"
                }`}
              >
                <tab.icon className="w-5 h-5 flex-shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 mt-2 md:mt-0 flex-wrap">
            {/* Search */}
            <div className="hidden lg:flex items-center gap-2 bg-white/70 rounded-xl px-3 py-1 border border-amber-200/50 min-w-[180px] flex-1">
              <Search className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <Input
                placeholder="Search members, events..."
                className="border-none bg-transparent shadow-none focus-visible:ring-0 w-full text-sm placeholder:text-amber-500/60"
              />
            </div>

            {/* Notifications */}
            <div className="relative group">
              <Button
                variant="ghost"
                size="sm"
                className="relative p-2 text-amber-700 hover:text-amber-900 hover:bg-amber-100/50 rounded-xl flex-shrink-0"
              >
                <Bell className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full animate-pulse"></div>
              </Button>
              <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs bg-amber-900 text-amber-50 opacity-0 group-hover:opacity-100 transition-opacity">
                Notifications
              </span>
            </div>

            {/* Settings */}
            <div className="relative group">
              <Button
                variant="ghost"
                size="sm"
                className="p-2 text-amber-700 hover:text-amber-900 hover:bg-amber-100/50 rounded-xl flex-shrink-0"
              >
                <Settings className="w-5 h-5" />
              </Button>
              <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs bg-amber-900 text-amber-50 opacity-0 group-hover:opacity-100 transition-opacity">
                Settings
              </span>
            </div>

            {/* Logout */}
            <div className="relative group">
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="p-2 text-amber-700 hover:text-red-600 hover:bg-red-50 rounded-xl flex-shrink-0 cursor-pointer"
              >
                <LogOut className="w-5 h-5" />
              </Button>
              <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-xs bg-amber-900 text-amber-50 opacity-0 group-hover:opacity-100 transition-opacity">
                Logout
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Active Tab Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {renderTabContent()}
      </main>
    </div>
  );
}
