"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CheckCircle,
  Clock,
  UserPlus,
  UserCheck,
  MoreHorizontal,
  GraduationCap,
  MapPin,
  Briefcase,
  Linkedin,
  Github,
  Twitter,
  MessageSquare,
  Coffee,
  Eye,
  TrendingUp,
  Crown
} from "lucide-react";

export default function Network() {
  const [activeFilter, setActiveFilter] = useState("all");

  const connections = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "AI Research Lead at Google",
      company: "Google",
      location: "San Francisco, CA",
      university: "Stanford University",
      major: "Computer Science",
      year: "Alumni '22",
      bio: "Passionate about machine learning and its applications in healthcare. Leading a team of 15 researchers at Google AI.",
      avatar: "SC",
      gradient: "from-orange-500 to-amber-600",
      isVerified: true,
      isPremium: true,
      connectionStatus: "connected",
      lastActive: "2 hours ago",
      tags: ["AI/ML", "Research", "Healthcare", "Python"],
      experience: "5+ years",
      socialLinks: {
        linkedin: "https://linkedin.com/in/sarahchen",
        github: "https://github.com/sarahchen",
        twitter: "https://twitter.com/sarahchen"
      },
      recentActivity: "Published paper on medical AI diagnostics"
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      title: "Senior Product Manager at Meta",
      company: "Meta",
      location: "Menlo Park, CA",
      university: "Stanford University",
      major: "CS & Business",
      year: "Alumni '20",
      bio: "Building products that connect billions of people. Formerly at Apple and startup founder with 2 exits.",
      avatar: "MR",
      gradient: "from-orange-500 to-amber-600",
      isVerified: true,
      isPremium: true,
      connectionStatus: "connected",
      lastActive: "1 day ago",
      tags: ["Product", "Strategy", "Mobile", "Growth"],
      experience: "8+ years",
      socialLinks: {
        linkedin: "https://linkedin.com/in/marcusrodriguez",
        twitter: "https://twitter.com/marcusrodriguez"
      },
      recentActivity: "Spoke at ProductCon about growth metrics"
    }
  ];

  const suggestedConnections = [
    {
      id: 3,
      name: "Zia",
      title: "Senior Software Engineer at Uber",
      company: "Apple",
      location: "San Francisco, CA",
      university: "Stanford University",
      major: "Computer Science",
      year: "Alumni '18",
      avatar: "AL",
      gradient: "from-indigo-500 to-purple-600",
      mutualConnections: 15,
      matchScore: 89,
      tags: ["Backend", "Distributed Systems", "Go", "Kubernetes"],
      reason: "Same university and mutual connections"
    },
    {
      id: 4,
      name: "Xav",
      title: "Product Designer at Figma",
      company: "Figma",
      location: "San Francisco, CA",
      university: "Stanford University",
      major: "Design",
      year: "Alumni '20",
      avatar: "XK",
      gradient: "from-indigo-500 to-purple-600",
      mutualConnections: 8,
      matchScore: 76,
      tags: ["Product Design", "Figma", "Design Systems", "Prototyping"],
      reason: "Similar interests in design and Stanford connection"
    }
  ];

  const getConnectionStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "not_connected":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getConnectionStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return UserCheck;
      case "pending":
        return Clock;
      case "not_connected":
        return UserPlus;
      default:
        return UserPlus;
    }
  };

  return (
    <div className="space-y-10 max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold text-orange-700">My Network</h1>
        <p className="text-xl italic text-amber-700">Build meaningful connections!</p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center">
        <Tabs defaultValue="connections" className="space-y-6 w-full lg:w-auto">
          <TabsList className="flex w-full md:max-w-2xl bg-gray-100 p-2 rounded-xl gap-2 mx-auto">
            <TabsTrigger
              value="connections"
              className="data-[state=active]:bg-white data-[state=active]:text-blue-600 
                         data-[state=active]:shadow-md rounded-lg px-6 py-3 transition-all 
                         cursor-pointer hover:bg-blue-50 hover:text-blue-700 hover:shadow-sm"
            >
              My Connections ({connections.length})
            </TabsTrigger>

            <TabsTrigger
              value="discover"
              className="data-[state=active]:bg-white data-[state=active]:text-blue-600 
                         data-[state=active]:shadow-md rounded-lg px-6 py-3 transition-all 
                         cursor-pointer hover:bg-blue-50 hover:text-blue-700 hover:shadow-sm"
            >
              Discover ({suggestedConnections.length})
            </TabsTrigger>
          </TabsList>

          {/* Connections Content */}
          <TabsContent value="connections" className="w-full flex justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-6xl">
              {connections.map((connection) => (
                <Card
                  key={connection.id}
                  className="cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/90 backdrop-blur-sm"
                >
                  <div className="relative p-6 pb-4 group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4 cursor-pointer">
                        <div className="relative">
                          <Avatar className="h-16 w-16 border-3 border-white shadow-lg">
                            <AvatarFallback className={`bg-gradient-to-r ${connection.gradient} text-white font-bold text-lg`}>
                              {connection.avatar}
                            </AvatarFallback>
                          </Avatar>
                          {connection.isPremium && (
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center cursor-pointer">
                              <Crown className="h-3 w-3 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1 cursor-pointer">
                            <h3 className="text-lg font-bold text-gray-900">{connection.name}</h3>
                            {connection.isVerified && <CheckCircle className="h-4 w-4 text-blue-500" />}
                          </div>
                          <p className="text-sm font-medium text-blue-600 cursor-pointer">{connection.title}</p>
                          <p className="text-sm text-gray-600 cursor-pointer">{connection.company}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {(() => {
                          const StatusIcon = getConnectionStatusIcon(connection.connectionStatus);
                          return (
                            <Badge className={`${getConnectionStatusColor(connection.connectionStatus)} flex items-center space-x-1 cursor-pointer`}>
                              <StatusIcon className="h-3 w-3" />
                              <span className="capitalize">{connection.connectionStatus.replace('_', ' ')}</span>
                            </Badge>
                          );
                        })()}
                        <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Card Body */}
                    <p className="text-sm text-gray-600 line-clamp-2 mb-4 cursor-pointer">{connection.bio}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
                        <GraduationCap className="h-4 w-4" />
                        <span>{connection.university} • {connection.major} • {connection.year}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
                        <MapPin className="h-4 w-4" />
                        <span>{connection.location}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
                        <Briefcase className="h-4 w-4" />
                        <span>{connection.experience} experience</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {connection.tags.slice(0, 4).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-gray-100 text-gray-700 cursor-pointer">{tag}</Badge>
                      ))}
                    </div>

                    <div className="p-3 bg-blue-50/50 rounded-lg mb-4 cursor-pointer">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-blue-600" />
                        <span className="text-sm text-blue-800 font-medium">Recent Activity:</span>
                      </div>
                      <p className="text-sm text-blue-700 mt-1">{connection.recentActivity}</p>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex space-x-2">
                        {connection.socialLinks.linkedin && <Button variant="outline" size="icon" className="cursor-pointer"><Linkedin className="h-4 w-4" /></Button>}
                        {connection.socialLinks.github && <Button variant="outline" size="icon" className="cursor-pointer"><Github className="h-4 w-4" /></Button>}
                        {connection.socialLinks.twitter && <Button variant="outline" size="icon" className="cursor-pointer"><Twitter className="h-4 w-4" /></Button>}
                      </div>
                      <div className="text-xs text-gray-500 cursor-pointer">Active {connection.lastActive}</div>
                    </div>

                    <div className="flex space-x-2 mt-4">
                      <Button className={`flex-1 bg-gradient-to-r ${connection.gradient} hover:opacity-90 text-white text-sm cursor-pointer`}>
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Message
                      </Button>
                      <Button variant="outline" className="flex-1 text-sm cursor-pointer">
                        <Coffee className="h-4 w-4 mr-2" />
                        Meet
                      </Button>
                      <Button variant="outline" size="icon" className="cursor-pointer">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Discover Content */}
          <TabsContent value="discover" className="w-full flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
              {suggestedConnections.map((person) => (
                <Card
                  key={person.id}
                  className="cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/90 backdrop-blur-sm text-center"
                >
                  <div className="p-6 group">
                    <div className="relative mb-4 cursor-pointer">
                      <Avatar className="h-20 w-20 border-3 border-white shadow-lg mx-auto">
                        <AvatarFallback className={`bg-gradient-to-r ${person.gradient} text-white font-bold text-xl`}>
                          {person.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <Badge className="absolute -top-2 -right-2 bg-blue-500 text-white cursor-pointer">{person.matchScore}% Match</Badge>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-1 cursor-pointer">{person.name}</h3>
                    <p className="text-sm font-medium text-blue-600 mb-1 cursor-pointer">{person.title}</p>
                    <p className="text-sm text-gray-600 mb-3 cursor-pointer">{person.company}</p>

                    <div className="mb-4 cursor-pointer">
                      <div className="text-sm text-gray-600 mb-2">{person.mutualConnections} mutual connections</div>
                      <p className="text-xs text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{person.reason}</p>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4 justify-center cursor-pointer">
                      {person.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-gray-100 text-gray-700 cursor-pointer">{tag}</Badge>
                      ))}
                    </div>

                    <div className="flex space-x-2">
                      <Button className={`flex-1 bg-gradient-to-r ${person.gradient} hover:opacity-90 text-white text-sm cursor-pointer`}>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Connect
                      </Button>
                      <Button variant="outline" size="icon" className="cursor-pointer">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

