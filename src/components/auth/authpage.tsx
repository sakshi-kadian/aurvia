"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Users,
  Settings,
  Sparkles,
  Award,
  Star,
  Globe,
  Target,
  Shield,
  Crown,
} from "lucide-react";

interface AuthPageProps {
  onRoleSelect: (role: "student" | "club_admin") => void;
  onBack: () => void;
}

export function AuthPage({ onRoleSelect, onBack }: AuthPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50/30 to-orange-50/20 flex items-center justify-center p-6">
      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-16">
          {/* Title */}
          <div className="flex items-center justify-center mb-5">
            <div className="text-5xl lg:text-7xl font-extrabold bg-orange-400 bg-clip-text text-transparent drop-shadow-lg animate-pulse-slow">
              Aurvia
            </div>
          </div>

          {/* Tagline Badge */}
          <div className="flex justify-center mb-8">
            <Badge className="bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 border border-amber-200 px-5 py-2 rounded-full flex items-center shadow-sm text-sm font-medium tracking-wide">
              Your Gateway to Opportunities
            </Badge>
          </div>

          {/* Subtext */}
          <p className="text-amber-700 text-base max-w-2xl mx-auto leading-relaxed italic font-medium">
            Select your role to unlock a personalized experience!
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* Student Card */}
          <Card
            className="relative p-8 border-2 border-stone-200 transition-all duration-300 cursor-pointer bg-white overflow-hidden rounded-3xl hover:shadow-2xl hover:scale-105 hover:border-blue-300 hover:shadow-blue-200/50"
            onClick={() => onRoleSelect("student")}
          >
            <div className="relative z-10 space-y-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-md">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <Badge className="bg-blue-100 text-blue-700 border-blue-200 mb-1 text-xs hover:scale-110 transition-transform duration-300">
                    Most Popular
                  </Badge>
                </div>
              </div>

              <h3 className="text-xl font-bold text-blue-800 mb-2">Student</h3>
              <p className="text-gray-700 mb-4 text-sm">
                Discover communities, attend exclusive events, connect with mentors, and build
                relationships that last.
              </p>

              <div className="space-y-2 mb-6 text-sm">
                {[
                  { icon: Globe, text: "Access 250+ student organizations" },
                  { icon: Target, text: "AI-powered club recommendations" },
                  { icon: Users, text: "Connect with like-minded peers" },
                  { icon: Award, text: "Find mentors & guidance" },
                  { icon: Shield, text: "Secure, private communications" },
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-300 to-blue-400 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm hover:shadow-lg transition-shadow duration-300">
                      <f.icon className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-700">{f.text}</span>
                  </div>
                ))}
              </div>

              <Button className="cursor-pointer w-full py-3 text-sm rounded-lg border-0 shadow-lg bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white transition-all duration-300">
                Continue as Student
                <Users className="ml-2 w-4 h-4" />
              </Button>

              <div className="mt-4 text-center text-xs text-gray-500">
                <div>Joined by 5,000+ students</div>
                <div className="flex justify-center mt-1 space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-blue-400 text-blue-400 hover:animate-pulse-slow"
                    />
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Club Admin Card */}
          <Card
            className="relative p-8 border-2 border-stone-200 transition-all duration-300 cursor-pointer bg-white overflow-hidden rounded-3xl hover:shadow-2xl hover:scale-105 hover:border-purple-300 hover:shadow-purple-200/50"
            onClick={() => onRoleSelect("club_admin")}
          >
            <div className="relative z-10 space-y-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-md">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200 mb-1 text-xs hover:scale-110 transition-transform duration-300">
                    Top Choice
                  </Badge>
                </div>
              </div>

              <h3 className="text-xl font-bold text-purple-800 mb-2">Club Admin</h3>
              <p className="text-gray-700 mb-4 text-sm">
                Build thriving communities, organize impactful events, and grow your legacy.
              </p>

              <div className="space-y-2 mb-6 text-sm">
                {[
                  { icon: Settings, text: "Advanced club management tools" },
                  { icon: Users, text: "Member engagement analytics" },
                  { icon: Target, text: "Event planning & promotion" },
                  { icon: Globe, text: "Multi-platform integration" },
                  { icon: Award, text: "Leadership resources" },
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-purple-300 to-purple-400 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm hover:shadow-lg transition-shadow duration-300">
                      <f.icon className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-700">{f.text}</span>
                  </div>
                ))}
              </div>

              <Button className="cursor-pointer w-full py-3 text-sm rounded-lg border-0 shadow-lg bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white transition-all duration-300">
                Continue as Club Admin
                <Crown className="ml-2 w-4 h-4" />
              </Button>

              <div className="mt-4 text-center text-xs text-gray-500">
                <div>Trusted by 250+ club leaders</div>
                <div className="flex justify-center mt-1 space-x-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-purple-400 text-purple-400 hover:animate-pulse-slow"
                    />
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Back Button */}
        <div className="flex justify-center mt-8">
          <Button
            onClick={onBack}
            className="cursor-pointer flex items-center justify-center space-x-2 px-6 py-3 rounded-xl border border-gray-300 text-white font-semibold bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 shadow-md hover:shadow-xl hover:from-orange-400 hover:via-amber-400 hover:to-orange-500 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
            <span>Back to Home</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

