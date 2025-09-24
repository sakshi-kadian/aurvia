"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Calendar as CalendarIcon,
  MapPin,
  Users,
  Star,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Crown,
  Award,
  Heart,
  Share2,
  Music,
  Code,
  Palette,
  Briefcase,
  Target,
  Sparkles,
  Camera,
} from "lucide-react";

export default function EventsTab() {
  const [activeTab, setActiveTab] = useState("featured");

  const featuredEvents = [
    {
      id: 1,
      title: "Annual Art Exhibition: Modern Visions",
      description: "Showcase of contemporary artworks by Stanford students, featuring paintings, sculptures, and digital art.",
      date: "Dec 22, 2024",
      time: "6:00 PM - 10:00 PM",
      location: "Cantor Arts Center",
      organizer: "Art & Art History",
      organizerInitials: "AA",
      attendees: 289,
      capacity: 400,
      price: "Free",
      category: "Art",
      categoryIcon: Palette,
      categoryColor: "bg-amber-100 text-amber-700",
      isVerified: true,
      registrationStatus: "not_registered",
      tags: ["Contemporary", "Student Art", "Exhibition"],
      rating: 4.8,
      reviews: 156,
      imageGradient: "from-orange-500 to-red-600",
    },
    {
      id: 2,
      title: "Startup Pitch Competition",
      description: "Student entrepreneurs present their innovative startups to venture capitalists and industry leaders.",
      date: "Dec 25, 2024",
      time: "10:00 AM - 8:00 PM",
      location: "Memorial Auditorium",
      organizer: "Business School",
      organizerInitials: "BS",
      attendees: 567,
      capacity: 800,
      price: "$25",
      category: "Business",
      categoryIcon: Briefcase,
      categoryColor: "bg-amber-100 text-amber-700",
      isVerified: true,
      registrationStatus: "waitlist",
      tags: ["Startup", "Entrepreneurship", "VC"],
      rating: 4.7,
      reviews: 89,
      imageGradient: "from-orange-500 to-red-600",
    },
  ];

  const myEvents = [
    {
      id: 3,
      title: "AI & Machine Learning Workshop",
      date: "Dec 23, 2024",
      status: "attended",
      organizer: "CS Department",
      organizerInitials: "CS",
      category: "Technology",
      categoryIcon: Code,
      categoryColor: "bg-purple-100 text-purple-700",
      imageGradient: "from-purple-500 to-violet-600",
      registrationDate: "Dec 10, 2024",
      location: "Gates Computer Science Building",
      time: "2:00 PM - 6:00 PM",
    },
    {
      id: 4,
      title: "Fall Jazz Festival",
      date: "Dec 25, 2025",
      status: "attended",
      organizer: "Symphony Orchestra",
      organizerInitials: "SO",
      category: "Music",
      categoryIcon: Music,
      categoryColor: "bg-purple-100 text-purple-700",
      imageGradient: "from-purple-500 to-violet-600",
      registrationDate: "Dec 12, 2024",
      location: "Tresidder Union",
      time: "6:00 PM - 9:00 PM",
    },
  ];

  const discoverEvents = [
    {
      id: 5,
      title: "Photography Exhibition: Campus Life",
      description: "Student photographers capture the essence of Stanford life through stunning visual narratives.",
      date: "Jan 5, 2025",
      time: "5:00 PM - 9:00 PM",
      location: "Midnight Art Gallery",
      organizer: "Photography Club",
      organizerInitials: "PC",
      category: "Art",
      categoryIcon: Camera,
      categoryColor: "bg-indigo-100 text-indigo-700",
      price: "Free",
      matchScore: 92,
      reason: "Based on your interest in visual arts and campus events",
      imageGradient: "from-indigo-500 to-purple-600",
      attendees: 89,
      capacity: 150,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "registered":
        return "bg-green-100 text-green-700 border-green-200";
      case "waitlist":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "attended":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "not_registered":
        return "bg-gray-100 text-gray-700 border-gray-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "registered":
        return CheckCircle;
      case "waitlist":
        return AlertCircle;
      case "attended":
        return Award;
      case "not_registered":
        return XCircle;
      default:
        return XCircle;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "registered":
        return "Registered";
      case "waitlist":
        return "Waitlist";
      case "attended":
        return "Attended";
      case "not_registered":
        return "Available";
      default:
        return status;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold text-orange-700">
          My Events
        </h1>
        <p className="text-xl italic text-amber-700">
          Discover amazing events!
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="bg-gray-50 p-1 rounded-xl border border-gray-200">
          <div className="flex space-x-1">
            {["featured", "my-events", "discover"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-lg font-medium transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab === "featured"
                  ? "Featured Events"
                  : tab === "my-events"
                  ? "My Events"
                  : "Discover"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === "featured" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredEvents.map((event) => (
              <Card
                key={event.id}
                className="group hover:shadow-lg transition-all duration-200 overflow-hidden border-gray-200 cursor-pointer"
              >
                <div className={`h-1 bg-gradient-to-r ${event.imageGradient}`}></div>
                <div className="p-6">
                  {/* Event Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-11 h-11 bg-gradient-to-r ${event.imageGradient} rounded-lg flex items-center justify-center`}
                      >
                        <event.categoryIcon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <Badge
                          className={`${event.categoryColor} text-xs font-medium border`}
                        >
                          {event.category}
                        </Badge>
                        {event.isVerified && (
                          <Crown className="h-4 w-4 text-amber-500 inline ml-2" />
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      {(() => {
                        const StatusIcon = getStatusIcon(event.registrationStatus);
                        return (
                          <Badge
                            className={`${getStatusColor(
                              event.registrationStatus
                            )} text-xs border`}
                          >
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {getStatusText(event.registrationStatus)}
                          </Badge>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Event Info */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-4">
                    {event.description}
                  </p>

                  {/* Event Details */}
                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-4 w-4" />
                      <span>
                        {event.date} • {event.time}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>
                          {event.attendees}/{event.capacity} attending
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-amber-500 fill-current" />
                        <span className="font-medium text-gray-900">
                          {event.rating}
                        </span>
                        <span className="text-gray-500">({event.reviews})</span>
                      </div>
                    </div>
                  </div>

                  {/* Organizer */}
                  <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback
                        className={`bg-gradient-to-r ${event.imageGradient} text-white text-sm font-semibold`}
                      >
                        {event.organizerInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {event.organizer}
                      </div>
                      <div className="text-xs text-gray-600">Event Organizer</div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {event.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs bg-gray-100 text-gray-700 border-gray-200 cursor-pointer hover:bg-gray-200 transition-colors"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button
                        className={`bg-gradient-to-r ${event.imageGradient} hover:opacity-90 text-white text-sm px-5 py-2 cursor-pointer`}
                        disabled={event.registrationStatus === "registered"}
                      >
                        {event.registrationStatus === "registered"
                          ? "Registered"
                          : event.registrationStatus === "waitlist"
                          ? "Join Waitlist"
                          : "Register"}
                      </Button>
                      <div className="text-sm font-semibold text-green-600">
                        {event.price}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-gray-400 hover:text-blue-600 cursor-pointer"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-gray-400 hover:text-red-500 cursor-pointer"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-gray-400 hover:text-blue-600 cursor-pointer"
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* My Events */}
        {activeTab === "my-events" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myEvents.map((event) => (
              <Card
                key={event.id}
                className="group hover:shadow-lg transition-all duration-200 overflow-hidden border-gray-200 cursor-pointer"
              >
                <div className={`h-1 bg-gradient-to-r ${event.imageGradient}`}></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-10 h-10 bg-gradient-to-r ${event.imageGradient} rounded-lg flex items-center justify-center`}
                      >
                        <event.categoryIcon className="h-5 w-5 text-white" />
                      </div>
                      <Badge
                        className={`${event.categoryColor} text-xs font-medium border`}
                      >
                        {event.category}
                      </Badge>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      {(() => {
                        const StatusIcon = getStatusIcon(event.status);
                        return (
                          <Badge
                            className={`${getStatusColor(event.status)} text-xs border`}
                          >
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {getStatusText(event.status)}
                          </Badge>
                        );
                      })()}
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {event.title}
                  </h3>

                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-4 w-4" />
                      <span>
                        {event.date} • {event.time}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback
                        className={`bg-gradient-to-r ${event.imageGradient} text-white text-xs font-semibold`}
                      >
                        {event.organizerInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">
                        {event.organizer}
                      </div>
                      <div className="text-xs text-gray-600">Event Organizer</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div>
                      {event.status === "attended" && (
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-amber-500 fill-current" />
                          <span className="text-gray-500">Your Rating</span>
                        </div>
                      )}
                      {(event.status === "registered" || event.status === "waitlist") &&
                        event.registrationDate && (
                          <span className="text-gray-600">
                            Registered: {event.registrationDate}
                          </span>
                        )}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs cursor-pointer hover:bg-gray-50"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Discover Events */}
        {activeTab === "discover" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {discoverEvents.map((event) => (
              <Card
                key={event.id}
                className="group hover:shadow-lg transition-all duration-200 overflow-hidden border-gray-200 cursor-pointer"
              >
                <div className={`h-1 bg-gradient-to-r ${event.imageGradient}`}></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-10 h-10 bg-gradient-to-r ${event.imageGradient} rounded-lg flex items-center justify-center`}
                      >
                        <event.categoryIcon className="h-5 w-5 text-white" />
                      </div>
                      <Badge
                        className={`${event.categoryColor} text-xs font-medium border`}
                      >
                        {event.category}
                      </Badge>
                    </div>
                    <Badge className="bg-blue-100 text-blue-700 text-xs border border-blue-200">
                      <Target className="h-3 w-3 mr-1" />
                      {event.matchScore}% Match
                    </Badge>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">{event.description}</p>

                  <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex items-center space-x-2 mb-1">
                      <Sparkles className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">Why recommended:</span>
                    </div>
                    <p className="text-sm text-blue-700">{event.reason}</p>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-4 w-4" />
                      <span>{event.date} • {event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>{event.attendees}/{event.capacity} attending</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className={`bg-gradient-to-r ${event.imageGradient} text-white text-xs font-semibold`}>
                        {event.organizerInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{event.organizer}</div>
                      <div className="text-xs text-gray-600">Event Organizer</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button className={`bg-gradient-to-r ${event.imageGradient} hover:opacity-90 text-white text-sm px-5 py-2 cursor-pointer`}>
                        Register Now
                      </Button>
                      <div className="text-sm font-semibold text-green-600">
                        {event.price}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-blue-600 cursor-pointer">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-red-500 cursor-pointer">
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

