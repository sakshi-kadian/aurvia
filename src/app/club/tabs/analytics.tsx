"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  Activity,
  Clock,
  DollarSign,
  Star,
  Zap,
  Filter,
  Download,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";

export default function AnalyticsTab() {
  const kpiData = [
    {
      title: "Total Members",
      value: "234",
      change: "+12",
      changePercent: "+5.4%",
      trend: "up",
      icon: Users,
      color: "bg-blue-500",
      description: "Active club members",
    },
    {
      title: "Event Attendance",
      value: "94%",
      change: "+2.1%",
      changePercent: "+2.3%",
      trend: "up",
      icon: Calendar,
      color: "bg-purple-500",
      description: "Average attendance rate",
    },
    {
      title: "Engagement Score",
      value: "4.8",
      change: "+0.3",
      changePercent: "+6.7%",
      trend: "up",
      icon: Star,
      color: "bg-amber-500",
      description: "Member satisfaction rating",
    },
    {
      title: "Revenue Generated",
      value: "$12,450",
      change: "+$2,340",
      changePercent: "+23.1%",
      trend: "up",
      icon: DollarSign,
      color: "bg-green-500",
      description: "From paid events",
    },
  ];

  const membershipGrowthData = [
    { month: "Sep", members: 156, newMembers: 24, churnRate: 2.1 },
    { month: "Oct", members: 168, newMembers: 18, churnRate: 1.8 },
    { month: "Nov", members: 185, newMembers: 22, churnRate: 1.5 },
    { month: "Dec", members: 198, newMembers: 19, churnRate: 1.2 },
    { month: "Jan", members: 215, newMembers: 25, churnRate: 1.4 },
    { month: "Feb", members: 228, newMembers: 21, churnRate: 1.1 },
    { month: "Mar", members: 234, newMembers: 14, churnRate: 0.9 },
  ];

  const revenueData = [
    { month: "Sep", revenue: 2150, expenses: 1890, profit: 260 },
    { month: "Oct", revenue: 3420, expenses: 2100, profit: 1320 },
    { month: "Nov", revenue: 2890, expenses: 2340, profit: 550 },
    { month: "Dec", revenue: 4200, expenses: 2800, profit: 1400 },
    { month: "Jan", revenue: 3850, expenses: 2650, profit: 1200 },
    { month: "Feb", revenue: 4680, expenses: 3200, profit: 1480 },
    { month: "Mar", revenue: 5200, expenses: 3400, profit: 1800 },
  ];

  const memberActivityData = [
    { week: "Week 1", messages: 245, eventViews: 189, profileViews: 156 },
    { week: "Week 2", messages: 298, eventViews: 234, profileViews: 187 },
    { week: "Week 3", messages: 267, eventViews: 198, profileViews: 165 },
    { week: "Week 4", messages: 312, eventViews: 267, profileViews: 201 },
  ];

  const insights = [
    {
      type: "positive",
      title: "Exceptional Event Attendance",
      description:
        "Your club maintains a 94% average attendance rate, significantly above the 78% platform average.",
      action: "Continue current event planning strategies",
      impact: "High",
      icon: TrendingUp,
    },
    {
      type: "opportunity",
      title: "Engagement Peak Times",
      description:
        "Member activity is highest on Tuesday and Thursday evenings (6-8 PM).",
      action: "Schedule important events during these peak times",
      impact: "Medium",
      icon: Clock,
    },
    {
      type: "growth",
      title: "New Member Retention",
      description:
        "90% of new members who attend their first event within 2 weeks stay active.",
      action: "Implement welcome event for new members",
      impact: "High",
      icon: Users,
    },
    {
      type: "financial",
      title: "Revenue Optimization",
      description:
        "Paid workshops have 2.3x higher satisfaction scores than free events.",
      action: "Consider premium workshop series",
      impact: "Medium",
      icon: DollarSign,
    },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getInsightColor = (type: string) => {
    const colors = {
      positive: "border-green-200 bg-green-50",
      opportunity: "border-blue-200 bg-blue-50",
      growth: "border-purple-200 bg-purple-50",
      financial: "border-amber-200 bg-amber-50",
    };
    return colors[type as keyof typeof colors] || "border-gray-200 bg-gray-50";
  };

  const getInsightIconColor = (type: string) => {
    const colors = {
      positive: "text-green-600",
      opportunity: "text-blue-600",
      growth: "text-purple-600",
      financial: "text-amber-600",
    };
    return colors[type as keyof typeof colors] || "text-gray-600";
  };

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-purple-900">Analytics View</h2>
          <p className="text-purple-600 italic mt-2">
            Data-driven insights for your club's success!
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
          <Button className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white">
            <RefreshCw className="w-4 h-4" />
            Refresh Data
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          const TrendIcon = kpi.trend === "up" ? ArrowUpRight : ArrowDownRight;
          return (
            <Card
              key={index}
              className="border-0 shadow-lg bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 cursor-pointer group rounded-2xl overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 ${kpi.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge
                    className={`${
                      kpi.trend === "up"
                        ? "bg-green-100 text-green-700 border-green-200"
                        : "bg-red-100 text-red-700 border-red-200"
                    } flex items-center gap-1`}
                  >
                    <TrendIcon className="w-3 h-3" />
                    {kpi.changePercent}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {kpi.value}
                  </h3>
                  <p className="text-sm text-gray-600">{kpi.title}</p>
                  <p className="text-xs text-gray-500">{kpi.description}</p>
                  <div className="flex items-center gap-1 text-sm">
                    <span className={kpi.trend === "up" ? "text-green-600" : "text-red-600"}>
                      {kpi.change}
                    </span>
                    <span className="text-gray-500">this month</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-purple-600 data-[state=active]:text-white cursor-pointer"
          >
            <BarChart3 className="w-4 h-4 mr-2" /> Overview
          </TabsTrigger>
          <TabsTrigger
            value="insights"
            className="data-[state=active]:bg-purple-600 data-[state=active]:text-white cursor-pointer"
          >
            <Zap className="w-4 h-4 mr-2" /> Insights
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Membership Growth */}
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-4 h-4 text-white" />
                  </div>
                  Membership Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={membershipGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "12px",
                        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="members"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.2}
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Revenue Trends */}
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-white" />
                  </div>
                  Revenue & Expenses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "12px",
                        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                      }}
                      formatter={(value) => [formatCurrency(Number(value)), ""]}
                    />
                    <Bar dataKey="revenue" fill="#10b981" radius={4} />
                    <Bar dataKey="expenses" fill="#ef4444" radius={4} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Member Activity */}
          <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                Member Activity Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={memberActivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="week" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="messages"
                    stroke="#8b5cf6"
                    strokeWidth={3}
                  />
                  <Line
                    type="monotone"
                    dataKey="eventViews"
                    stroke="#06b6d4"
                    strokeWidth={3}
                  />
                  <Line
                    type="monotone"
                    dataKey="profileViews"
                    stroke="#f59e0b"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid gap-6">
            {insights.map((insight, index) => {
              const Icon = insight.icon;
              return (
                <Card
                  key={index}
                  className={`border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all cursor-pointer ${getInsightColor(
                    insight.type
                  )}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${getInsightIconColor(
                          insight.type
                        )} bg-white/50`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-bold text-gray-900">{insight.title}</h3>
                          <Badge
                            className={`${
                              insight.impact === "High"
                                ? "bg-red-100 text-red-700 border-red-200"
                                : "bg-yellow-100 text-yellow-700 border-yellow-200"
                            }`}
                          >
                            {insight.impact} Impact
                          </Badge>
                        </div>
                        <p className="text-gray-700 mb-4">{insight.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-medium text-gray-900">
                            Recommended Action:{" "}
                            <span className="text-purple-600">{insight.action}</span>
                          </div>
                          <Button size="sm" className="bg-purple-600 hover:bg-purple-700 cursor-pointer">
                            Take Action
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* AI Summary */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                AI-Powered Club Health Summary
                <Badge className="bg-purple-100 text-purple-800 border-purple-200 ml-auto">
                  Real-time Analysis
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-white/80 rounded-xl">
                <h4 className="font-semibold text-purple-900 mb-2">
                  Overall Club Health: Excellent (92/100)
                </h4>
                <p className="text-purple-700 text-sm mb-3">
                  Your club demonstrates exceptional performance across all key metrics. Member engagement is above average, 
                  event attendance is consistently high, and financial health is strong.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">95%</div>
                    <div className="text-xs text-gray-600">Member Satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">89%</div>
                    <div className="text-xs text-gray-600">Growth Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-600">94%</div>
                    <div className="text-xs text-gray-600">Activity Score</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/80 rounded-xl">
                <div>
                  <h5 className="font-medium text-purple-900">Next Recommendation</h5>
                  <p className="text-sm text-purple-700">
                    Launch a mentorship program to boost member retention by 15%
                  </p>
                </div>
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700 cursor-pointer">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
