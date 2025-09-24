"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Users,
  TrendingUp,
  ArrowRight,
  Settings,
  Target,
  Zap,
  Crown,
  Rocket,
  Plus,
  Star,
  BarChart3,
} from "lucide-react";

export default function ClubDashboardTab() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const greeting =
    currentTime.getHours() < 12
      ? "Morning"
      : currentTime.getHours() < 17
      ? "Afternoon"
      : "Evening";

  const upcomingEvents = [
    {
      title: "AI Ethics Panel Discussion",
      status: "Published",
      date: "Today",
      time: "7:00 PM",
      location: "Science Building Auditorium",
      registrations: 124,
      urgent: true,
    },
    {
      title: "Machine Learning Workshop",
      status: "Draft",
      date: "March 15",
      time: "2:00 PM",
      location: "Tech Lab",
      registrations: 67,
      urgent: false,
    },
    {
      title: "Research Symposium",
      status: "Published",
      date: "March 18",
      time: "10:00 AM",
      location: "Main Auditorium",
      registrations: 89,
      urgent: false,
    },
    {
      title: "Spring Tech Festival",
      status: "Review",
      date: "March 20",
      time: "6:30 PM",
      location: "Student Center",
      registrations: 45,
      urgent: false,
    },
  ];

  const recentActivities = upcomingEvents
    .sort((a, b) => {
      const order = { Published: 0, Review: 1, Draft: 2 };
      return order[a.status as keyof typeof order] - order[b.status as keyof typeof order];
    })
    .map((event) => ({
      icon: Calendar,
      gradient: event.urgent ? "from-red-400 to-red-500" : "from-amber-400 to-orange-400",
      title: event.title,
      subtitle: `${event.date} • ${event.time} • ${event.location}`,
      time: `${event.registrations} registrations`,
    }));

  const quickActions = [
    { label: "Create Event", icon: Plus, color: "from-purple-500 to-purple-600" },
    { label: "Manage Members", icon: Users, color: "from-indigo-500 to-indigo-600" },
    { label: "View Analytics", icon: BarChart3, color: "from-indigo-500 to-indigo-600" },
    { label: "Club Settings", icon: Settings, color: "from-purple-600 to-purple-600" },
  ];

  const recommendations = [
    { icon: Target, type: "growth", title: "Increase Event Attendance", reason: "Engage more members", impact: "+20%", rating: 4.5 },
    { icon: Zap, type: "efficiency", title: "Streamline Club Meetings", reason: "Save time", impact: "+15%", rating: 4.2 },
    { icon: Star, type: "engagement", title: "Boost Member Participation", reason: "Encourage interaction", impact: "+30%", rating: 4.8 },
  ];

  const clubActions = [
    { icon: Users, title: "Member Management", description: "Manage all club members efficiently", metric: "234 members", gradient: "from-orange-400 to-amber-400" },
    { icon: Calendar, title: "Event Planning", description: "Plan and schedule club events", metric: "12 upcoming", gradient: "from-amber-400 to-orange-400" },
    { icon: BarChart3, title: "Analytics", description: "Track club performance and growth", metric: "94% attendance", gradient: "from-orange-400 to-amber-400" },
    { icon: Settings, title: "Settings", description: "Configure club preferences", metric: "Updated", gradient: "from-amber-400 to-orange-400" },
  ];

  return (
    <div className="space-y-12 p-6 lg:p-12">
      {/* Welcome Header */}
      <Card className="relative overflow-hidden bg-gradient-to-r from-purple-500 via-violet-500 to-purple-500 border-purple-300/60 p-6 lg:p-10 text-center space-y-3 rounded-3xl shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white drop-shadow leading-tight">
          Good {greeting}!
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-purple-50/90 max-w-3xl italic mx-auto leading-relaxed font-medium">
          Empower your community, create lasting impact, and lead with purpose!
        </p>
      </Card>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8 lg:space-y-10">
          {/* Recent Activity */}
          <Card className="p-6 lg:p-8 border border-gray-200 bg-white rounded-3xl shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between mb-6 lg:mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-400 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Recent Activity</h2>
              </div>
              <Button
                variant="ghost"
                className="text-amber-600 hover:text-amber-800 font-medium cursor-pointer"
              >
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <div className="space-y-6">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex flex-col p-4 lg:p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl hover:shadow-md transition cursor-pointer group"
                >
                  <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 text-sm sm:text-base mb-1">
                    {activity.title}
                  </h3>
                  <p className="text-sm text-amber-800 mb-1">{activity.subtitle}</p>
                  <p className="text-xs text-amber-600">{activity.time}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8 lg:space-y-10">
          {/* Club Performance */}
          <Card className="p-6 lg:p-8 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 border border-amber-200 rounded-3xl shadow-sm hover:shadow-md transition">
            <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-4 lg:mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              Club Performance
            </h3>
            <div className="space-y-4">
              {/* Active Members */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 flex items-center gap-2 text-xs sm:text-sm">
                    <Users className="w-4 h-4 text-purple-600" /> Active Members
                  </span>
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">234</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full w-4/5"></div>
                </div>
                <p className="text-xs text-green-600 mt-1">+12 this month</p>
              </div>

              {/* Event Attendance */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 flex items-center gap-2 text-xs sm:text-sm">
                    <Calendar className="w-4 h-4 text-purple-600" /> Event Attendance
                  </span>
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">94%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full w-[94%]"></div>
                </div>
                <p className="text-xs text-green-600 mt-1">Above target</p>
              </div>

              {/* Member Engagement */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 flex items-center gap-2 text-xs sm:text-sm">
                    <Star className="w-4 h-4 text-purple-600" /> Engagement Score
                  </span>
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">4.8</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full w-[96%]"></div>
                </div>
                <p className="text-xs text-green-600 mt-1">Excellent rating</p>
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6 lg:p-8 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 border border-amber-200 rounded-3xl shadow-sm hover:shadow-md transition">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 lg:mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center">
                <Crown className="w-5 h-5 text-white" />
              </div>
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-4 lg:gap-5">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={index}
                    className={`h-20 flex flex-col items-center justify-center gap-1 bg-gradient-to-r ${action.color} text-white shadow-md hover:shadow-lg hover:scale-105 transition cursor-pointer text-xs sm:text-sm`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="font-medium">{action.label}</span>
                  </Button>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* AI Recommendations */}
      <Card className="p-6 lg:p-8 bg-gradient-to-br from-purple-50/80 to-violet-50/60 border border-purple-200/50 rounded-3xl shadow-sm hover:shadow-md transition">
        <div className="flex items-center gap-3 mb-6 lg:mb-8">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-purple-900">Growth Recommendations</h2>
          <Badge className="bg-purple-100 text-purple-800 border-purple-200 ml-auto text-xs sm:text-sm">
            AI-Powered Insights
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {recommendations.map((rec, index) => {
            const Icon = rec.icon;
            return (
              <div
                key={index}
                className="p-4 lg:p-5 rounded-xl bg-white/80 hover:bg-white transition-all duration-300 cursor-pointer group border border-purple-100/50 hover:border-purple-200/80 hover:shadow-md"
              >
                <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                  <div className="w-8 h-8 lg:w-9 lg:h-9 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                  </div>
                  <Badge className="bg-purple-100 text-purple-800 text-xs sm:text-sm border-purple-200 capitalize">
                    {rec.type}
                  </Badge>
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-purple-900 mb-1 lg:mb-2">
                  {rec.title}
                </h3>
                <p className="text-xs sm:text-sm text-purple-700 mb-2 lg:mb-3">{rec.reason}</p>
                <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600">
                  <span className="text-green-600 font-medium">{rec.impact}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{rec.rating}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Management Hub */}
      <Card className="border-0 shadow-lg bg-amber-50">
        <CardContent>
          <div className="flex items-center gap-3 mb-6 lg:mb-8">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-orange-900">Management Hub</h2>
            <Badge className="bg-orange-100 text-orange-800 border-orange-200 ml-auto text-xs sm:text-sm">
              Club Leadership Tools
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {clubActions.map((action) => {
              const Icon = action.icon;
              return (
                <div
                  key={action.title}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${action.gradient} text-orange-900 shadow-lg 
                             hover:shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer relative group flex flex-col justify-between`}
                >
                  <div className="mb-4">
                    <Icon className="w-8 h-8 text-amber-900 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="font-bold mb-2 text-amber-900">{action.title}</h3>
                  <p className="text-amber-900 text-sm mb-3 whitespace-pre-line">{action.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xs text-amber-900">{action.metric}</span>
                    <ArrowRight className="w-4 h-4 text-amber-900 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

