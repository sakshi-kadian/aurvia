"use client";

import { useState, ChangeEvent, KeyboardEvent } from "react";
import {
  User,
  Users,
  Phone,
  Video,
  MoreVertical,
  Send,
  ChevronLeft,
  MessageCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Chat {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
  type: "personal" | "group";
  members?: number;
}

const chats: Chat[] = [
  {
    id: 1,
    name: "Name",
    lastMessage: "The event was planned perfectly!",
    timestamp: "2 min ago",
    unread: 2,
    avatar: "A",
    online: true,
    type: "personal",
  },
  {
    id: 2,
    name: "Name",
    lastMessage: "Your chem notes were nice!",
    timestamp: "1 hour ago",
    unread: 0,
    avatar: "Z",
    online: false,
    type: "personal",
  },
  {
    id: 3,
    name: "Data Science Club",
    lastMessage: "Person: Don't forget about tomorrow's workshop.",
    timestamp: "10 min ago",
    unread: 5,
    avatar: "Q",
    members: 234,
    type: "group",
    online: true,
  },
  {
    id: 4,
    name: "ML Study Group",
    lastMessage: "Person: I uploaded the new dataset.",
    timestamp: "30 min ago",
    unread: 3,
    avatar: "S",
    members: 45,
    type: "group",
    online: true,
  },
];

const ChatAvatar = ({ chat }: { chat: Chat }) => (
  <div className="relative">
    <Avatar className="w-12 h-12">
      <AvatarFallback
        className={`${
          chat.type === "group" ? "bg-purple-500" : "bg-blue-500"
        } text-white`}
      >
        {chat.avatar}
      </AvatarFallback>
    </Avatar>
    {chat.online && (
      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
    )}
  </div>
);

const ChatItem = ({
  chat,
  onClick,
}: {
  chat: Chat;
  onClick: () => void;
}) => (
  <Card
    onClick={onClick}
    className="cursor-pointer hover:shadow-md transition-shadow duration-200 border border-gray-100"
  >
    <CardContent className="p-4">
      <div className="flex items-center space-x-4">
        <ChatAvatar chat={chat} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center space-x-2">
              <h4 className="font-semibold text-gray-900 truncate">
                {chat.name}
              </h4>
              {chat.type === "group" && chat.members && (
                <Badge variant="outline" className="text-xs">
                  {chat.members}
                </Badge>
              )}
            </div>
            <span className="text-sm text-gray-500">{chat.timestamp}</span>
          </div>
          <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
        </div>
        <div className="flex flex-col items-end space-y-2">
          {chat.type === "group" && <Users className="w-4 h-4 text-gray-400" />}
        </div>
      </div>
    </CardContent>
  </Card>
);

interface Message {
  id: number;
  text: string;
  isOwn: boolean;
  timestamp: string;
}

const ChatView = ({ chat, onBack }: { chat: Chat; onBack: () => void }) => {
  const [messageText, setMessageText] = useState<string>("");

  const messages: Message[] = [
    { id: 1, text: chat.lastMessage, isOwn: false, timestamp: chat.timestamp },
    { id: 2, text: "Thanks! I'll check it out.", isOwn: true, timestamp: "Just now" },
  ];

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setMessageText(e.target.value);
  };

  const handleSend = () => {
    if (messageText.trim() === "") return;
    setMessageText("");
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="rounded-2xl shadow-xl h-[500px] md:h-[600px] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="hover:bg-gray-100 p-2 rounded cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <ChatAvatar chat={chat} />
            <div>
              <h3 className="font-semibold">{chat.name}</h3>
              <p className="text-sm text-gray-600">
                {chat.type === "group"
                  ? `${chat.members} members`
                  : chat.online
                  ? "Active now"
                  : "Last seen 2h ago"}
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            {chat.type === "personal" && (
              <>
                <button className="hover:bg-gray-100 p-2 rounded cursor-pointer">
                  <Phone className="w-4 h-4" />
                </button>
                <button className="hover:bg-gray-100 p-2 rounded cursor-pointer">
                  <Video className="w-4 h-4" />
                </button>
              </>
            )}
            <button className="hover:bg-gray-100 p-2 rounded cursor-pointer">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs rounded-2xl px-4 py-2 ${
                message.isOwn ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-800"
              }`}
            >
              <p>{message.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex items-center space-x-3">
          <Input
            value={messageText}
            onChange={handleInputChange}
            placeholder={`Message ${chat.name}...`}
            className="flex-1"
            onKeyPress={handleKeyPress}
          />
          <button
            onClick={handleSend}
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function ChatsTab() {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "personal" | "group">("all");

  const filteredChats = chats.filter(
    (chat) => activeTab === "all" || chat.type === activeTab
  );

  const personalChats = filteredChats.filter((chat) => chat.type === "personal");
  const groupChats = filteredChats.filter((chat) => chat.type === "group");

  if (selectedChat) {
    return (
      <div className="min-h-screen p-4">
        <div className="max-w-4xl mx-auto">
          <ChatView chat={selectedChat} onBack={() => setSelectedChat(null)} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-extrabold text-orange-700">My Messages</h1>
          <p className="text-xl italic text-amber-700">Stay Connected!</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 p-1 rounded-xl bg-gray-100">
          {[
            { key: "all", label: "All", icon: MessageCircle },
            { key: "personal", label: "Personal", icon: User },
            { key: "group", label: "Group", icon: Users },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as "all" | "personal" | "group")}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer ${
                activeTab === key
                  ? "bg-blue-500 text-white"
                  : "text-gray-600 hover:text-blue-600 hover:bg-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Chat Lists */}
        <div className="space-y-6">
          {(activeTab === "all" || activeTab === "personal") &&
            personalChats.length > 0 && (
              <div>
                {activeTab === "all" && (
                  <div className="flex items-center space-x-2 mb-4">
                    <User className="w-5 h-5 text-blue-500" />
                    <h2 className="text-xl font-semibold">Personal Chats</h2>
                  </div>
                )}
                <div className="space-y-3">
                  {personalChats.map((chat) => (
                    <ChatItem
                      key={chat.id}
                      chat={chat}
                      onClick={() => setSelectedChat(chat)}
                    />
                  ))}
                </div>
              </div>
            )}

          {(activeTab === "all" || activeTab === "group") &&
            groupChats.length > 0 && (
              <div>
                {activeTab === "all" && (
                  <div className="flex items-center space-x-2 mb-4">
                    <Users className="w-5 h-5 text-purple-500" />
                    <h2 className="text-xl font-semibold">Group Chats</h2>
                  </div>
                )}
                <div className="space-y-3">
                  {groupChats.map((chat) => (
                    <ChatItem
                      key={chat.id}
                      chat={chat}
                      onClick={() => setSelectedChat(chat)}
                    />
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
