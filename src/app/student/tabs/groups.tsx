"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Calendar as CalendarIcon,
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
  Target,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

export default function GroupsTab() {
  const [activeTab, setActiveTab] = useState("featured");

  const featuredGroups = [
    {
      id: 1,
      name: "Curious Explorers Society",
      description: "Leading community for artificial intelligence enthusiasts. Join us for workshops, hackathons, and networking with industry professionals.",
      founded: "2023",
      members: 1247,
      category: "Technology",
      categoryIcon: Code,
      categoryColor: "bg-amber-100 text-amber-700",
      isVerified: true,
      membershipStatus: "not_member",
      tags: ["AI", "Machine Learning", "Tech"],
      rating: 4.9,
      reviews: 234,
      imageGradient: "from-orange-500 to-red-600",
      president: "Emily Chen",
      presidentInitials: "EC",
      meetingFreq: "Weekly",
      nextEvent: "Dec 22, 2025 - AI Workshop"
    },
    {
      id: 2,
      name: "Creative Arts Collective",
      description: "Diverse community of artists, designers, and creators. Explore visual arts, digital design, and collaborative projects.",
      founded: "2025",
      members: 892,
      category: "Arts",
      categoryIcon: Palette,
      categoryColor: "bg-amber-100 text-amber-700",
      isVerified: true,
      membershipStatus: "not_member",
      tags: ["Art", "Design", "Creative"],
      rating: 4.8,
      reviews: 156,
      imageGradient: "from-orange-500 to-red-600",
      president: "Maya Rodriguez",
      presidentInitials: "MR",
      meetingFreq: "Weekend",
      nextEvent: "Dec 20, 2025 - Art Exhibition"
    },
  ];

  const myGroups = [
    {
      id: 3,
      name: "Tech Society",
      joinedDate: "Sep 15, 2024",
      status: "active_member",
      role: "Member",
      category: "Technology",
      categoryIcon: Code,
      categoryColor: "bg-purple-100 text-purple-700",
      imageGradient: "from-purple-500 to-violet-600",
      president: "Stephen Chen",
      presidentInitials: "AC",
      members: 1247,
      nextEvent: "Dec 1, 2025 - AI Workshop"
    },
    {
      id: 4,
      name: "Music Production Club",
      joinedDate: "Oct 3, 2024",
      status: "active_member",
      role: "Events Coordinator",
      category: "Music",
      categoryIcon: Music,
      categoryColor: "bg-purple-100 text-purple-700",
      imageGradient: "from-purple-500 to-violet-600",
      president: "Ash Lee",
      presidentInitials: "JL",
      members: 623,
      nextEvent: "Dec 3, 2025 - Studio Session"
    },
  ];

  const discoverGroups = [
    {
      id: 5,
      name: "Robotics Engineering Team",
      description: "Build autonomous robots and compete in national championships. Perfect for engineering students passionate about robotics.",
      category: "Engineering",
      categoryIcon: Zap,
      categoryColor: "bg-indigo-100 text-indigo-700",
      imageGradient: "from-indigo-500 to-purple-600",
      president: "Tech Team",
      presidentInitials: "TT",
      members: 89,
      matchScore: 94,
      reason: "Based on your CS background and interest in AI/ML projects",
      founded: "2021",
      meetingFreq: "Twice weekly"
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "member":
      case "active_member":
        return "bg-green-100 text-green-700 border-green-200";
      case "pending":
      case "pending_approval":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "not_member":
        return "bg-gray-100 text-gray-700 border-gray-200";
      case "alumni":
        return "bg-blue-100 text-blue-700 border-blue-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "member":
      case "active_member":
        return CheckCircle;
      case "pending":
      case "pending_approval":
        return AlertCircle;
      case "not_member":
        return XCircle;
      case "alumni":
        return Award;
      default:
        return XCircle;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "member":
      case "active_member":
        return "Member";
      case "pending":
      case "pending_approval":
        return "Pending";
      case "not_member":
        return "Join";
      case "alumni":
        return "Alumni";
      default:
        return status;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold text-orange-700">
          My Groups
        </h1>
        <p className="text-xl italic text-amber-700">
          Connect with communities!
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="bg-gray-50 p-1 rounded-xl border border-gray-200">
          <div className="flex space-x-1">
            {["featured", "my-groups", "discover"].map((tab) => (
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
                  ? "Featured Groups"
                  : tab === "my-groups"
                  ? "My Groups"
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
            {featuredGroups.map((group) => (
              <Card
                key={group.id}
                className="group hover:shadow-lg transition-all duration-200 overflow-hidden border-gray-200 cursor-pointer"
              >
                <div className={`h-1 bg-gradient-to-r ${group.imageGradient}`}></div>
                <div className="p-6">
                  {/* Group Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-11 h-11 bg-gradient-to-r ${group.imageGradient} rounded-lg flex items-center justify-center`}
                      >
                        <group.categoryIcon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <Badge
                          className={`${group.categoryColor} text-xs font-medium border`}
                        >
                          {group.category}
                        </Badge>
                        {group.isVerified && (
                          <Crown className="h-4 w-4 text-amber-500 inline ml-2" />
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      {(() => {
                        const StatusIcon = getStatusIcon(group.membershipStatus);
                        return (
                          <Badge
                            className={`${getStatusColor(
                              group.membershipStatus
                            )} text-xs border`}
                          >
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {getStatusText(group.membershipStatus)}
                          </Badge>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Group Info */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {group.name}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-4">
                    {group.description}
                  </p>

                  {/* Group Details */}
                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>{group.members} members</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-amber-500 fill-current" />
                        <span className="font-medium text-gray-900">
                          {group.rating}
                        </span>
                        <span className="text-gray-500">({group.reviews})</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-4 w-4" />
                      <span>Founded {group.founded} • Meets {group.meetingFreq}</span>
                    </div>
                    {group.nextEvent && (
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="text-green-700">Next: {group.nextEvent}</span>
                      </div>
                    )}
                  </div>

                  {/* President */}
                  <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback
                        className={`bg-gradient-to-r ${group.imageGradient} text-white text-sm font-semibold`}
                      >
                        {group.presidentInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {group.president}
                      </div>
                      <div className="text-xs text-gray-600">Group President</div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {group.tags.map((tag, index) => (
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
                        className={`bg-gradient-to-r ${group.imageGradient} hover:opacity-90 text-white text-sm px-5 py-2 cursor-pointer`}
                        disabled={group.membershipStatus === "member"}
                      >
                        {group.membershipStatus === "member"
                          ? "Joined"
                          : group.membershipStatus === "pending"
                          ? "Pending"
                          : "Join Group"}
                      </Button>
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

        {/* My Groups */}
        {activeTab === "my-groups" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myGroups.map((group) => (
              <Card
                key={group.id}
                className="group hover:shadow-lg transition-all duration-200 overflow-hidden border-gray-200 cursor-pointer"
              >
                <div className={`h-1 bg-gradient-to-r ${group.imageGradient}`}></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-10 h-10 bg-gradient-to-r ${group.imageGradient} rounded-lg flex items-center justify-center`}
                      >
                        <group.categoryIcon className="h-5 w-5 text-white" />
                      </div>
                      <Badge
                        className={`${group.categoryColor} text-xs font-medium border`}
                      >
                        {group.category}
                      </Badge>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                      {(() => {
                        const StatusIcon = getStatusIcon(group.status);
                        return (
                          <Badge
                            className={`${getStatusColor(group.status)} text-xs border`}
                          >
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {getStatusText(group.status)}
                          </Badge>
                        );
                      })()}
                      {group.role && group.role !== "Pending" && (
                        <Badge className="bg-purple-100 text-purple-700 text-xs border border-purple-200">
                          {group.role}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {group.name}
                  </h3>

                  <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback
                        className={`bg-gradient-to-r ${group.imageGradient} text-white text-xs font-semibold`}
                      >
                        {group.presidentInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">
                        {group.president}
                      </div>
                      <div className="text-xs text-gray-600">{group.members} members</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div>
                      {group.status === "active_member" && (
                        <span className="text-gray-600">Joined: {group.joinedDate}</span>
                      )}
                      {group.status === "pending_approval" && (
                        <span className="text-gray-600">Applied: {group.joinedDate}</span>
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

                  {group.nextEvent && group.status === "active_member" && (
                    <div className="mt-3 p-2 bg-green-50 rounded-lg border border-green-100">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-green-700 font-medium">
                          Next: {group.nextEvent}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Discover Groups */}
        {activeTab === "discover" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {discoverGroups.map((group) => (
              <Card
                key={group.id}
                className="group hover:shadow-lg transition-all duration-200 overflow-hidden border-gray-200 cursor-pointer"
              >
                <div className={`h-1 bg-gradient-to-r ${group.imageGradient}`}></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-10 h-10 bg-gradient-to-r ${group.imageGradient} rounded-lg flex items-center justify-center`}
                      >
                        <group.categoryIcon className="h-5 w-5 text-white" />
                      </div>
                      <Badge
                        className={`${group.categoryColor} text-xs font-medium border`}
                      >
                        {group.category}
                      </Badge>
                    </div>
                    <Badge className="bg-blue-100 text-blue-700 text-xs border border-blue-200">
                      <Target className="h-3 w-3 mr-1" />
                      {group.matchScore}% Match
                    </Badge>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {group.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">{group.description}</p>

                  <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex items-center space-x-2 mb-1">
                      <Sparkles className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">Why recommended:</span>
                    </div>
                    <p className="text-sm text-blue-700">{group.reason}</p>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>{group.members} members</span>
                      </div>
                      <span>Founded {group.founded}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-4 w-4" />
                      <span>Meets {group.meetingFreq}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className={`bg-gradient-to-r ${group.imageGradient} text-white text-xs font-semibold`}>
                        {group.presidentInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{group.president}</div>
                      <div className="text-xs text-gray-600">Group Leaders</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button className={`bg-gradient-to-r ${group.imageGradient} hover:opacity-90 text-white text-sm px-5 py-2 cursor-pointer`}>
                        Join Group
                      </Button>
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

