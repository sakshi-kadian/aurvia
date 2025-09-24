"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Plus,
  Users,
  MapPin,
  Clock,
  Edit,
  Share2,
  Eye,
  Star,
  Settings,
  CheckCircle,
  AlertCircle,
  PlayCircle,
  Award
} from "lucide-react";

export default function EventsTab() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Status Filters
  const statusFilters = [
    { id: "all", label: "All Events", count: 15 },
    { id: "draft", label: "Draft", count: 3 },
    { id: "upcoming", label: "Upcoming", count: 4 },
    { id: "ongoing", label: "Live", count: 2 },
    { id: "completed", label: "Completed", count: 6 }
  ];

  // Sample Events Data
  const events = [
    {
      id: 1,
      title: "AI Ethics & Future Tech Panel",
      description: "Deep dive into AI ethics, responsible technology development, and future implications for society.",
      date: "2025-01-25",
      time: "15:00 - 18:00",
      location: "Science Building Auditorium",
      category: "academic",
      status: "ongoing",
      organizer: "Dr. Sarah Kim",
      registrations: 124,
      capacity: 150,
      attendance: 118,
      price: "Free",
      budget: 2500,
      revenue: 0,
      rating: 4.8,
      totalRatings: 67,
      tags: ["AI", "Ethics", "Technology", "Future"],
      urgent: true,
      lastUpdated: "2 hours ago"
    },
    {
      id: 2,
      title: "Tech Industry Career Fair",
      description: "Connect with leading tech companies, explore internships, and discover full-time opportunities.",
      date: "2025-02-05",
      time: "10:00 - 16:00",
      location: "Student Center Ballroom",
      category: "career",
      status: "upcoming",
      organizer: "Career Committee",
      registrations: 267,
      capacity: 300,
      attendance: 0,
      price: "Free",
      budget: 5000,
      revenue: 0,
      rating: null,
      totalRatings: 0,
      tags: ["Career", "Networking", "Industry"],
      urgent: false,
      lastUpdated: "3 days ago"
    },
    {
      id: 3,
      title: "Innovation Hackathon",
      description: "48-hour intensive hackathon focusing on sustainable technology solutions and social impact projects.",
      date: "2025-02-10",
      time: "Friday 18:00 - Sunday 18:00",
      location: "Innovation Center",
      category: "competition",
      status: "draft",
      organizer: "Event Team",
      registrations: 0,
      capacity: 120,
      attendance: 0,
      price: "$50",
      budget: 8000,
      revenue: 0,
      rating: null,
      totalRatings: 0,
      tags: ["Hackathon", "Innovation", "Sustainability"],
      urgent: true,
      lastUpdated: "5 hours ago"
    },
    {
      id: 5,
      title: "Alumni Success Stories Evening",
      description: "Inspiring stories from successful alumni, networking opportunities, and career guidance sessions.",
      date: "2025-01-20",
      time: "18:00 - 21:00",
      location: "Alumni Hall",
      category: "networking",
      status: "completed",
      organizer: "Alumni Relations",
      registrations: 156,
      capacity: 180,
      attendance: 142,
      price: "Free",
      budget: 3200,
      revenue: 0,
      rating: 4.9,
      totalRatings: 128,
      tags: ["Alumni", "Success Stories", "Networking"],
      urgent: false,
      lastUpdated: "1 week ago"
    },
  ];

  // Filter Events
  const filteredEvents = events.filter(event => {
    const matchesSearch = 
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || event.status === selectedStatus;
    const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Helper Functions
  const getStatusColor = (status: string) => {
    const colors = {
      draft: "bg-yellow-100 text-yellow-700 border-yellow-200",
      upcoming: "bg-blue-100 text-blue-700 border-blue-200",
      ongoing: "bg-green-100 text-green-700 border-green-200",
      completed: "bg-purple-100 text-purple-700 border-purple-200"
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-700 border-gray-200";
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      draft: Edit,
      upcoming: CheckCircle,
      ongoing: PlayCircle,
      completed: Award
    };
    return icons[status as keyof typeof icons] || CheckCircle;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      workshop: "text-purple-600",
      networking: "text-green-600",
      competition: "text-red-600",
      social: "text-orange-600",
      academic: "text-blue-600",
      career: "text-indigo-600"
    };
    return colors[category as keyof typeof colors] || "text-gray-600";
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-purple-900">
            Event Management
          </h2>
          <p className="text-purple-600 italic mt-2">
            Create, manage, and analyze your club events!
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="cursor-pointer bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-5 py-2 rounded-xl">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
          <Button className="cursor-pointer bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-5 py-2 rounded-xl">
            <Plus className="w-4 h-4" />
            New Event
          </Button>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {statusFilters.map((filter) => (
          <Button
            key={filter.id}
            onClick={() => setSelectedStatus(filter.id)}
            variant={selectedStatus === filter.id ? "default" : "outline"}
            size="sm"
            className={`cursor-pointer transition-all ${
              selectedStatus === filter.id
                ? "bg-purple-600 hover:bg-purple-700 text-white border-purple-600"
                : "hover:bg-purple-50 hover:border-purple-200"
            }`}
          >
            {filter.label}
          </Button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="space-y-6">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => {
            const StatusIcon = getStatusIcon(event.status);
            const attendanceRate = event.capacity > 0 ? (event.registrations / event.capacity) * 100 : 0;
            const actualAttendanceRate = event.attendance > 0 ? (event.attendance / event.registrations) * 100 : 0;
            
            return (
              <Card key={event.id} className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 cursor-pointer group rounded-2xl overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex">
                    {/* Event Visual - Fixed to cover full height */}
                    <div className="w-64 flex-shrink-0 bg-gradient-to-br from-purple-100 via-violet-100 to-purple-200 flex items-center justify-center relative group-hover:from-purple-200 group-hover:via-violet-200 group-hover:to-purple-300 transition-all duration-300">
                      <Calendar className="w-16 h-16 text-purple-600/60" />
                      
                      {/* Status Badge Overlay */}
                      <div className="absolute top-4 left-4">
                        <Badge className={`${getStatusColor(event.status)} border flex items-center gap-1`}>
                          <StatusIcon className="w-3 h-3" />
                          {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                        </Badge>
                      </div>
                      
                      {/* Urgent Indicator */}
                      {event.urgent && (
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-red-100 text-red-700 border-red-200 animate-pulse">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Urgent
                          </Badge>
                        </div>
                      )}
                    </div>
                    
                    {/* Event Details */}
                    <div className="flex-1 p-6 space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">{event.title}</h3>
                            <Badge className={`text-xs ${getCategoryColor(event.category)} border-current bg-transparent`}>
                              {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                            </Badge>
                          </div>
                          <p className="text-gray-600 text-sm leading-relaxed">{event.description}</p>
                        </div>
                      </div>

                      {/* Event Metadata */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4 text-purple-600" />
                          <span>{formatDate(event.date)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="w-4 h-4 text-purple-600" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4 text-purple-600" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Users className="w-4 h-4 text-purple-600" />
                          <span>{event.registrations}/{event.capacity} registered</span>
                        </div>
                      </div>

                      {/* Event Metrics */}
                      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                        <div className="bg-blue-50 rounded-lg p-3 text-center hover:bg-blue-100 transition-colors cursor-pointer">
                          <div className="text-lg font-bold text-blue-600">{event.registrations}</div>
                          <div className="text-xs text-blue-600">Registrations</div>
                        </div>
                        
                        {event.attendance > 0 && (
                          <div className="bg-green-50 rounded-lg p-3 text-center hover:bg-green-100 transition-colors cursor-pointer">
                            <div className="text-lg font-bold text-green-600">{event.attendance}</div>
                            <div className="text-xs text-green-600">Attended</div>
                          </div>
                        )}
                        
                        <div className="bg-purple-50 rounded-lg p-3 text-center hover:bg-purple-100 transition-colors cursor-pointer">
                          <div className="text-lg font-bold text-purple-600">{formatCurrency(event.budget)}</div>
                          <div className="text-xs text-purple-600">Budget</div>
                        </div>
                        
                        {event.revenue > 0 && (
                          <div className="bg-emerald-50 rounded-lg p-3 text-center hover:bg-emerald-100 transition-colors cursor-pointer">
                            <div className="text-lg font-bold text-emerald-600">{formatCurrency(event.revenue)}</div>
                            <div className="text-xs text-emerald-600">Revenue</div>
                          </div>
                        )}
                        
                        {event.rating && (
                          <div className="bg-amber-50 rounded-lg p-3 text-center hover:bg-amber-100 transition-colors cursor-pointer">
                            <div className="text-lg font-bold text-amber-600 flex items-center justify-center gap-1">
                              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                              {event.rating}
                            </div>
                            <div className="text-xs text-amber-600">{event.totalRatings} ratings</div>
                          </div>
                        )}
                      </div>

                      {/* Progress Bars */}
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Registration Progress</span>
                            <span>{Math.round(attendanceRate)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-gradient-to-r from-purple-500 to-violet-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${attendanceRate}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        {event.attendance > 0 && (
                          <div>
                            <div className="flex justify-between text-sm text-gray-600 mb-1">
                              <span>Actual Attendance Rate</span>
                              <span>{Math.round(actualAttendanceRate)}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                              <div 
                                className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${actualAttendanceRate}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {event.tags.map((tag, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs text-purple-600 border-purple-200 hover:bg-purple-50 cursor-pointer">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {event.organizer.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <span className="text-sm text-gray-600">Organized by <span className="font-medium text-gray-900">{event.organizer}</span></span>
                            <div className="text-xs text-gray-500">Updated {event.lastUpdated}</div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="hover:bg-purple-50 hover:border-purple-200 cursor-pointer">
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm" className="hover:bg-purple-50 hover:border-purple-200 cursor-pointer">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="hover:bg-purple-50 hover:border-purple-200 cursor-pointer">
                            <Share2 className="w-4 h-4 mr-1" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          // Empty State
          <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm rounded-2xl">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-100 to-violet-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No events found</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                {searchTerm || selectedStatus !== "all" || selectedCategory !== "all" 
                  ? "Try adjusting your search criteria or filters to find events."
                  : "Start creating amazing events for your club members to participate in."}
              </p>
              <div className="flex gap-3 justify-center">
                <Button 
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedStatus("all");
                    setSelectedCategory("all");
                  }}
                  variant="outline" 
                  className="hover:bg-purple-50 hover:border-purple-200 cursor-pointer"
                >
                  Clear Filters
                </Button>
                <Button className="bg-purple-600 hover:bg-purple-700 cursor-pointer">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Event
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

