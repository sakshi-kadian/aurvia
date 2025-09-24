"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Users,
  Heart,
  Star,
  TrendingUp,
  ArrowRight,
  MapPin,
  BookOpen,
  Target,
  Zap,
  Bolt,
  Rocket,
  User,
} from "lucide-react";

export default function DashboardTab() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState("dashboard");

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
      club: "Philosophy & Technology Club",
      date: "Today",
      time: "7:00 PM",
      location: "Science Building Auditorium",
      attendees: 124,
      urgent: true,
    },
    {
      title: "Career Fair Prep Workshop",
      club: "Professional Development Club",
      date: "March 15",
      time: "2:00 PM",
      location: "Student Center",
      attendees: 89,
      urgent: false,
    },
    {
      title: "Entrepreneurship Bootcamp",
      club: "Innovation & Startups Club",
      date: "March 18",
      time: "10:00 AM",
      location: "Business Hall",
      attendees: 56,
      urgent: false,
    },
    {
      title: "Spring Music Festival",
      club: "Performing Arts Club",
      date: "March 20",
      time: "6:30 PM",
      location: "Open Grounds",
      attendees: 200,
      urgent: false,
    },
  ];

  const quickActions = [
    { label: "Find Study Buddy", icon: Users, color: "from-blue-500 to-blue-600" },
    { label: "Browse Events", icon: Calendar, color: "from-green-500 to-green-600" },
    { label: "Join New Club", icon: Star, color: "from-purple-500 to-purple-600" },
    { label: "Share Achievement", icon: Heart, color: "from-orange-500 to-orange-600" },
  ];

  const recommendations = [
    {
      type: "club",
      title: "Machine Learning Society",
      reason: "Based on your Computer Science interests",
      members: 234,
      rating: 4.8,
      icon: Target,
    },
    {
      type: "event",
      title: "Leadership Workshop Series",
      reason: "Perfect for your career goals",
      participants: 78,
      rating: 4.9,
      icon: TrendingUp,
    },
    {
      type: "mentor",
      title: "Connect with Dr. Sarah Johnson",
      reason: "AI Research expert in your field",
      experience: "15+ years",
      rating: 5.0,
      icon: BookOpen,
    },
  ];

  const Actions = [
    {
      title: "Smart Match",
      description: "AI-Powered Club Discovery\nPersonalized recommendations based on your interests",
      icon: Target,
      gradient: "from-orange-400 to-amber-400",
      metric: "98% compatibility",
    },
    {
      title: "High Impact",
      description: "Career-Focused Events\nCurated opportunities for your career path",
      icon: Calendar,
      gradient: "from-amber-400 to-orange-400",
      metric: "5+ Fortune 500",
    },
    {
      title: "Premium",
      description: "Elite Network Access\nConnect with industry leaders & alumni",
      icon: Users,
      gradient: "from-orange-400 to-amber-400",
      metric: "Alumni in 50+ countries",
    },
    {
      title: "Innovation",
      description: "Research Opportunities\nJoin cutting-edge research projects",
      icon: Zap,
      gradient: "from-amber-400 to-orange-500",
      metric: "$2M+ in grants",
    },
  ];

  return (
    <div className="space-y-12 p-6 lg:p-12">

      {/* Welcome Header */}
      <Card className="relative overflow-hidden bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 border-amber-300/60 p-6 lg:p-10 text-center space-y-3 rounded-3xl shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white drop-shadow leading-tight">
          Good {greeting}!
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-amber-50/90 max-w-3xl italic mx-auto leading-relaxed font-medium">
          Explore opportunities, enrich experiences, and shape your journey
        </p>
      </Card>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">

        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8 lg:space-y-10">

          {/* Upcoming Events */}
          <Card className="p-6 lg:p-8 border border-gray-200 bg-white rounded-3xl shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-between mb-6 lg:mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-400 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Upcoming Events</h2>
              </div>
              <Button
                variant="ghost"
                className="text-amber-600 hover:text-amber-800 font-medium cursor-pointer"
              >
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <div className="space-y-4 lg:space-y-5">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 lg:p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl hover:shadow-md transition cursor-pointer group"
                >
                  <div className="flex items-start gap-3 lg:gap-4">
                    <div
                      className={`w-3 h-3 rounded-full mt-2 ${event.urgent ? "bg-red-400" : "bg-green-400"}`}
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 text-sm sm:text-base mb-1">
                        {event.title}
                      </h3>
                      <p className="text-xs text-amber-700 mb-1 lg:mb-2">{event.club}</p>
                      <div className="space-y-0.5 text-xs text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{event.date} at {event.time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          <span>{event.attendees} attending</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {event.urgent ? (
                    <Badge className="bg-red-100 text-red-700 border-red-200 animate-pulse px-3 py-1 rounded-full text-xs sm:text-sm">
                      Urgent
                    </Badge>
                  ) : (
                    <Badge className="bg-amber-100 text-amber-700 border-amber-200 px-3 py-1 rounded-full text-xs sm:text-sm">
                      Upcoming
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8 lg:space-y-10">

          {/* Your Activity */}
          <Card className="p-6 lg:p-8 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 border border-amber-200 rounded-3xl shadow-sm hover:shadow-md transition">
            <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-4 lg:mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              Your Activity
            </h3>

            <div className="space-y-4">
              {/* Events Attended */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 flex items-center gap-2 text-xs sm:text-sm">
                    <Calendar className="w-4 h-4 text-amber-600" /> Events Attended
                  </span>
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">23</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full w-3/4"></div>
                </div>
                <p className="text-xs text-green-600 mt-1">+4 this month</p>
              </div>

              {/* New Connections */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 flex items-center gap-2 text-xs sm:text-sm">
                    <Users className="w-4 h-4 text-amber-600" /> New Connections
                  </span>
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">12</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full w-2/5"></div>
                </div>
                <p className="text-xs text-green-600 mt-1">+8 this week</p>
              </div>

              {/* Club Participation */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-700 flex items-center gap-2 text-xs sm:text-sm">
                    <Star className="w-4 h-4 text-amber-600" /> Club Participation
                  </span>
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">89%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full w-[89%]"></div>
                </div>
                <p className="text-xs text-green-600 mt-1">Above average</p>
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6 lg:p-8 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 border border-amber-200 rounded-3xl shadow-sm hover:shadow-md transition">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 lg:mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              Quick Actions
            </h3>

            <div className="grid grid-cols-2 gap-4 lg:gap-5">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  className={`h-20 flex flex-col items-center justify-center gap-1 bg-gradient-to-r ${action.color} text-white shadow-md hover:shadow-lg hover:scale-105 transition cursor-pointer text-xs sm:text-sm`}
                >
                  <action.icon className="w-6 h-6" />
                  <span className="font-medium">{action.label}</span>
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* AI Recommendations */}
      <Card className="p-6 lg:p-8 bg-gradient-to-br from-indigo-50/80 to-blue-50/60 border border-indigo-200/50 rounded-3xl shadow-sm hover:shadow-md transition">
        <div className="flex items-center gap-3 mb-6 lg:mb-8">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-indigo-900">AI Recommendations</h2>
          <Badge className="bg-indigo-100 text-indigo-800 border-indigo-200 ml-auto text-xs sm:text-sm">
            Personalized for You
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="p-4 lg:p-5 rounded-xl bg-white/80 hover:bg-white transition-all duration-300 cursor-pointer group border border-indigo-100/50 hover:border-indigo-200/80 hover:shadow-md"
            >
              <div className="flex items-center gap-2 lg:gap-3 mb-2 lg:mb-3">
                <div className="w-8 h-8 lg:w-9 lg:h-9 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <rec.icon className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
                </div>
                <Badge className="bg-indigo-100 text-indigo-800 text-xs sm:text-sm border-indigo-200 capitalize">
                  {rec.type}
                </Badge>
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-indigo-900 mb-1 lg:mb-2">{rec.title}</h3>
              <p className="text-xs sm:text-sm text-indigo-700 mb-2 lg:mb-3">{rec.reason}</p>
              <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600">
                <span>
                  {rec.members && `${rec.members} members`}
                  {rec.participants && `${rec.participants} participants`}
                  {rec.experience && rec.experience}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{rec.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Action Hub */}
      <Card className="border-0 shadow-lg bg-amber-50">
        <CardContent>
          <div className="flex items-center gap-3 mb-6 lg:mb-8">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-orange-900">Action Hub</h2>
            <Badge className="bg-orange-100 text-orange-800 border-orange-200 ml-auto text-xs sm:text-sm">
              Personalized for You
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Actions.map((action) => (
              <div
                key={action.title}
                className={`p-6 rounded-2xl bg-gradient-to-br ${action.gradient} text-orange-900 shadow-lg 
                           hover:shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer relative group`}
              >
                <div className="mb-4">
                  <action.icon className="w-8 h-8 text-amber-900 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-bold mb-2 text-amber-900">{action.title}</h3>
                <p className="text-amber-900 text-sm mb-3 whitespace-pre-line">{action.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-amber-900">{action.metric}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 text-amber-900" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

