"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  UserPlus,
  Settings,
  Clock,
  Mail,
  BookOpen,
  GraduationCap,
  Calendar,
  Eye,
  MapPin,
  Phone,
  Award,
  UserCheck,
  UserX,
  MessageCircle,
} from "lucide-react";

type ActiveMember = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  role: string;
  major: string;
  year: string;
  joinDate: string;
  lastActive: string;
  eventsAttended: number;
  contributionScore: number;
  badges: string[];
  phone: string;
  location: string;
  bio: string;
  skills: string[];
  projects: number;
  gpa: number;
};

type PendingMember = {
  id: number;
  name: string;
  email: string;
  avatar: string;
  major: string;
  year: string;
  appliedDate: string;
  motivation: string;
  experience: string;
};

export default function Members() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState<"all" | "leadership" | "member">("all");
  const [selectedYear, setSelectedYear] = useState<string>("all");

  const activeMembers: ActiveMember[] = [
    {
      id: 1,
      name: "Sarah Chen",
      email: "sarah.chen@university.edu",
      avatar: "",
      role: "President",
      major: "Computer Science",
      year: "Senior",
      joinDate: "2025-09-15",
      lastActive: "2 hours ago",
      eventsAttended: 15,
      contributionScore: 95,
      badges: ["Leadership Team", "Event Organizer", "Top Contributor"],
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      bio: "Passionate about AI ethics and building inclusive tech communities.",
      skills: ["Leadership", "Python", "Machine Learning", "Public Speaking"],
      projects: 8,
      gpa: 3.81,
    },
    {
      id: 2,
      name: "Zia Smith",
      email: "alex.rivera@university.edu",
      avatar: "",
      role: "Vice President",
      major: "Artificial Intelligence",
      year: "Junior",
      joinDate: "2025-10-02",
      lastActive: "1 day ago",
      eventsAttended: 12,
      contributionScore: 88,
      badges: ["Leadership Team", "Research Contributor", "Mentor"],
      phone: "+1 (555) 234-5678",
      location: "Boston, MA",
      bio: "Researching computer vision and its applications in healthcare.",
      skills: ["Research", "Computer Vision", "TensorFlow", "Mentoring"],
      projects: 6,
      gpa: 2.93,
    },
    {
      id: 3,
      name: "Maya Singh",
      email: "maya.singh@university.edu",
      avatar: "",
      role: "Secretary",
      major: "Computer Science + HCI",
      year: "Junior",
      joinDate: "2025-09-20",
      lastActive: "3 hours ago",
      eventsAttended: 18,
      contributionScore: 89,
      badges: ["Leadership Team", "Community Builder", "Design Expert"],
      phone: "+1 (555) 345-6789",
      location: "Chicago, IL",
      bio: "Bridging technology and human experience through thoughtful design.",
      skills: ["UI/UX Design", "JavaScript", "User Research", "Prototyping"],
      projects: 12,
      gpa: 3.31,
    },
  ];

  const pendingMembers: PendingMember[] = [
    {
      id: 4,
      name: "Shadow",
      email: "shadow@university.edu",
      avatar: "",
      major: "Computer Science",
      year: "Sophomore",
      appliedDate: "2025-03-10",
      motivation:
        "I'm passionate about AI research and want to contribute to cutting-edge projects while building meaningful connections with like-minded peers.",
      experience: "Completed ML internship at tech startup, published research paper on neural networks.",
    },
    {
      id: 5,
      name: "Spring",
      email: "spring@university.edu",
      avatar: "",
      major: "Software Engineering",
      year: "Junior",
      appliedDate: "2025-03-12",
      motivation:
        "Looking to collaborate on innovative projects and share my passion for clean code and software architecture with the community.",
      experience: "Software engineering intern at Fortune 500 company, team lead for university capstone project.",
    },
    {
      id: 6,
      name: "Rivera",
      email: "rivera@university.edu",
      avatar: "",
      major: "Cybersecurity",
      year: "Freshman",
      appliedDate: "2025-03-14",
      motivation:
        "Excited to learn from experienced members and contribute to cybersecurity awareness initiatives while developing my technical skills.",
      experience: "Cybersecurity competition winner, certified in CompTIA Security+.",
    },
  ];

  const filteredActiveMembers = activeMembers.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.major.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesRole =
      selectedRole === "all" ||
      (selectedRole === "leadership" && ["President", "Vice President", "Secretary"].includes(member.role)) ||
      (selectedRole === "member" && member.role === "Member");

    const matchesYear = selectedYear === "all" || member.year.toLowerCase() === selectedYear.toLowerCase();

    return matchesSearch && matchesRole && matchesYear;
  });

  const filteredPendingMembers = pendingMembers.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.major.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesYear = selectedYear === "all" || member.year.toLowerCase() === selectedYear.toLowerCase();

    return matchesSearch && matchesYear;
  });

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      President: "bg-purple-100 text-purple-700 border-purple-200",
      "Vice President": "bg-violet-100 text-violet-700 border-violet-200",
      Secretary: "bg-violet-100 text-violet-700 border-violet-200",
      Member: "bg-blue-100 text-blue-700 border-blue-200",
    };
    return colors[role] || "bg-gray-100 text-gray-700 border-gray-200";
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-purple-900">Member Management</h2>
          <p className="text-purple-600 italic mt-2">Manage your community!</p>
        </div>
        <div className="flex gap-3">
          <Button className="cursor-pointer bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-5 py-2 rounded-xl">
            <Settings className="w-4 h-4" /> Settings
          </Button>
          <Button className="cursor-pointer bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-5 py-2 rounded-xl">
            <UserPlus className="w-4 h-4" /> Invite Members
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="active" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:grid-cols-2 justify-center">
          <TabsTrigger
            value="active"
            className="data-[state=active]:bg-purple-600 data-[state=active]:text-white cursor-pointer"
          >
            <Users className="w-4 h-4 mr-2" /> Active Members
          </TabsTrigger>
          <TabsTrigger
            value="pending"
            className="data-[state=active]:bg-purple-600 data-[state=active]:text-white cursor-pointer"
          >
            <Clock className="w-4 h-4 mr-2" /> Pending ({pendingMembers.length})
          </TabsTrigger>
        </TabsList>

        {/* Active Members */}
        <TabsContent value="active" className="space-y-6">
          <div className="grid gap-6">
            {filteredActiveMembers.map((member) => (
              <Card
                key={member.id}
                className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 cursor-pointer group rounded-2xl overflow-hidden"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback className="bg-gradient-to-r from-purple-500 to-violet-600 text-white font-bold">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                              {member.name}
                            </h3>
                            <Badge className={`${getRoleColor(member.role)} text-xs border`}>
                              {member.role}
                            </Badge>
                          </div>

                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                            <span className="flex items-center gap-1">
                              <Mail className="w-4 h-4" /> {member.email}
                            </span>
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-4 h-4" /> {member.major}
                            </span>
                            <span className="flex items-center gap-1">
                              <GraduationCap className="w-4 h-4" /> {member.year}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="text-gray-700 text-sm mb-4 italic">{member.bio}</p>

                      {/* Key Stats */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="bg-blue-50 rounded-lg p-3 text-center hover:bg-blue-100 transition-colors cursor-pointer">
                          <div className="text-lg font-bold text-blue-600">{member.eventsAttended}</div>
                          <div className="text-xs text-blue-600">Events Attended</div>
                        </div>
                        <div className="bg-purple-50 rounded-lg p-3 text-center hover:bg-purple-100 transition-colors cursor-pointer">
                          <div className="text-lg font-bold text-purple-600">{member.contributionScore}</div>
                          <div className="text-xs text-purple-600">Contribution Score</div>
                        </div>
                        <div className="bg-green-50 rounded-lg p-3 text-center hover:bg-green-100 transition-colors cursor-pointer">
                          <div className="text-lg font-bold text-green-600">{member.projects}</div>
                          <div className="text-xs text-green-600">Projects</div>
                        </div>
                        <div className="bg-amber-50 rounded-lg p-3 text-center hover:bg-amber-100 transition-colors cursor-pointer">
                          <div className="text-lg font-bold text-amber-600">{member.gpa}</div>
                          <div className="text-xs text-amber-600">GPA</div>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {member.skills.map((skill, idx) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="text-xs text-purple-600 border-purple-200 hover:bg-purple-50 cursor-pointer"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Achievements */}
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Achievements</h4>
                        <div className="flex flex-wrap gap-2">
                          {member.badges.map((badge, idx) => (
                            <Badge key={idx} className="bg-amber-100 text-amber-700 border-amber-200 text-xs">
                              <Award className="w-3 h-3 mr-1" /> {badge}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Additional Info */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" /> <span>{member.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4" /> <span>{member.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" /> <span>Joined {new Date(member.joinDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye className="w-4 h-4" /> <span>Last Active {member.lastActive}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Pending Members */}
        <TabsContent value="pending" className="space-y-6">
          <div className="grid gap-6">
            {filteredPendingMembers.map((applicant) => (
              <Card
                key={applicant.id}
                className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 cursor-pointer group rounded-2xl overflow-hidden border-l-4 border-l-yellow-400"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    <Avatar className="w-16 h-16 flex-shrink-0">
                      <AvatarImage src={applicant.avatar} />
                      <AvatarFallback className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white font-bold">
                        {getInitials(applicant.name)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors mb-2">
                            {applicant.name}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                            <span>{applicant.email}</span>
                            <span>•</span>
                            <span>{applicant.major}</span>
                            <span>•</span>
                            <span>{applicant.year}</span>
                            <span>•</span>
                            <span>Applied {new Date(applicant.appliedDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
                          Pending Review
                        </Badge>
                      </div>

                      {/* Experience & Motivation */}
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Experience</h4>
                        <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{applicant.experience}</p>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Motivation</h4>
                        <p className="text-sm text-gray-700 italic bg-purple-50 p-3 rounded-lg">
                          "{applicant.motivation}"
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex gap-3">
                          <Button size="sm" className="bg-green-500 hover:bg-green-600 cursor-pointer">
                            <UserCheck className="w-4 h-4 mr-1" /> Accept
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <UserX className="w-4 h-4 mr-1" /> Decline
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="hover:bg-purple-50 hover:border-purple-200 cursor-pointer"
                          >
                            <MessageCircle className="w-4 h-4 mr-1" /> Interview
                          </Button>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="hover:bg-purple-50 hover:border-purple-200 cursor-pointer"
                        >
                          <Eye className="w-4 h-4 mr-1" /> Full Profile
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredPendingMembers.length === 0 && (
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm rounded-2xl">
                <CardContent className="p-12 text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-yellow-100 to-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Clock className="w-10 h-10 text-yellow-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">No pending applications</h3>
                  <p className="text-gray-600 mb-8 max-w-md mx-auto">
                    All applications have been reviewed. New applications will appear here.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

