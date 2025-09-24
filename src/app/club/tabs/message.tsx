"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Plus,
  Search,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  Send,
} from "lucide-react";

export default function MessageTab() {
  const [selectedChat, setSelectedChat] = useState(0);

  const chats = [
    {
      id: 0,
      name: "Executive Board",
      type: "group",
      lastMessage: "Budget proposal looks good for approval",
      time: "5m ago",
      avatar: "EB",
      online: true,
    },
    {
      id: 1,
      name: "Ray",
      type: "direct",
      lastMessage: "The event logistics are all set!",
      time: "30m ago",
      avatar: "SC",
      online: true,
    },
    {
      id: 2,
      name: "Event Planning Team",
      type: "group",
      lastMessage: "Venue confirmed for next week!",
      time: "1h ago",
      avatar: "EP",
      online: false,
    },
    {
      id: 3,
      name: "Ash",
      type: "direct",
      lastMessage: "Thanks for the quick approval!",
      time: "2h ago",
      avatar: "AJ",
      online: false,
    },
  ];

  const messages = [
    {
      id: 1,
      sender: "Michelle",
      message: "The budget proposal for the conference looks comprehensive.",
      time: "2:30 PM",
      isMe: true,
    },
    {
      id: 2,
      sender: "Sarah",
      message: "Reviewed all the quotes.",
      time: "2:32 PM",
      isMe: false,
    },
    {
      id: 3,
      sender: "Emily",
      message: "Financial projections.",
      time: "2:35 PM",
      isMe: false,
    },
    {
      id: 4,
      sender: "Zhang",
      message: "Excellent work everyone. Let's move forward with the approval.",
      time: "2:36 PM",
      isMe: true,
    },
  ];

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-purple-900">
            Team Communication
          </h2>
          <p className="text-purple-600 italic mt-2">
            Stay connected with your team!
          </p>
        </div>
        <Button className="cursor-pointer bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-5 py-2 rounded-xl">
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>
      </div>

      {/* Main Chat Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">
        {/* Chat List */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm flex flex-col">
          <CardHeader className="px-5 py-4 border-b border-gray-200/50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">
                Conversations
              </CardTitle>
              <Button variant="ghost" size="icon">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-scroll px-2 py-3 space-y-1 hide-scrollbar">
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={`p-3 rounded-lg cursor-pointer transition-all hover:bg-purple-50/60 ${
                  selectedChat === chat.id
                    ? "bg-purple-50 border-l-4 border-purple-500"
                    : ""
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative shrink-0">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback
                        className={`${
                          chat.type === "group"
                            ? "bg-gradient-to-r from-purple-500 to-violet-500"
                            : "bg-gradient-to-r from-blue-500 to-indigo-500"
                        } text-white font-bold`}
                      >
                        {chat.avatar}
                      </AvatarFallback>
                    </Avatar>
                    {chat.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-gray-800 truncate">
                        {chat.name}
                      </h4>
                      <span className="text-xs text-gray-500">
                        {chat.time}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">
                      {chat.lastMessage}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Chat Window */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm h-full flex flex-col lg:col-span-2">
          {/* Chat Header */}
          <CardHeader className="px-5 py-4 border-b border-gray-200/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-gradient-to-r from-purple-500 to-violet-500 text-white font-bold">
                    {chats[selectedChat].avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold text-gray-800">
                    {chats[selectedChat].name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {chats[selectedChat].type === "group"
                      ? "5 members"
                      : "Online now"}
                  </p>
                </div>
              </div>
              <div className="flex space-x-1">
                <Button variant="ghost" size="icon">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 overflow-y-scroll px-5 py-4 space-y-5 hide-scrollbar">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.isMe ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] space-y-1 ${
                    message.isMe ? "order-2" : "order-1"
                  }`}
                >
                  {!message.isMe && (
                    <p className="text-xs text-gray-500 ml-2">{message.sender}</p>
                  )}
                  <div
                    className={`px-4 py-2 rounded-2xl shadow-sm ${
                      message.isMe
                        ? "bg-gradient-to-r from-purple-500 to-violet-500 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.message}</p>
                  </div>
                  <p
                    className={`text-xs text-gray-500 ${
                      message.isMe ? "text-right mr-2" : "ml-2"
                    }`}
                  >
                    {message.time}
                  </p>
                </div>
                {!message.isMe && (
                  <Avatar className="w-8 h-8 order-1 mr-2">
                    <AvatarFallback className="bg-gradient-to-r from-gray-400 to-gray-600 text-white text-xs">
                      {message.sender
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </CardContent>

          {/* Message Input */}
          <div className="px-5 py-4 border-t border-gray-200/50">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon">
                <Paperclip className="w-4 h-4" />
              </Button>
              <div className="flex-1 relative">
                <Input
                  placeholder="Type a message..."
                  className="pr-12 bg-gray-50/50 border-gray-200/50"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2"
                >
                  <Smile className="w-4 h-4" />
                </Button>
              </div>
              <Button className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-4 py-2 rounded-xl">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

