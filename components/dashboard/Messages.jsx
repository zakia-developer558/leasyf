"use client";

import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import SearchInput from "../SearchInput";
import ChatBox from "../ChatBox";
import FocusIcon from "../icons/FocusIcon";

const fallbackAvatar = "/default-avatar.png";
const fallbackAdImage = "/default-ad-image.png"; // Make sure this exists in your public folder

const ItemSection = ({ adRefs }) => {
  const ad = adRefs?.[0]?.adId;

  if (!ad) {
    return null;
  }

  // Get first photo from ad or use fallback
  const adImage = ad.photos?.[0] || fallbackAdImage;
  const adTitle = ad.title || "No title available";

  return (
    <div className="border border-gray-300 rounded-lg p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <div className="flex items-center gap-3">
        <div className="relative h-[60px] w-[60px] rounded overflow-hidden">
          <Image
            src={adImage}
            alt={adTitle}
            fill
            className="object-cover"
            onError={(e) => {
              e.currentTarget.src = fallbackAdImage;
            }}
          />
        </div>
        <p className="text-[13px] font-bold">{adTitle}</p>
      </div>

      <div className="flex items-center gap-3 text-[10px] self-start sm:self-center">
        <Link
          href={`/product/${ad._id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          View listing
        </Link>
        <Link
          href={`/product/${ad._id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FocusIcon />
        </Link>
      </div>
    </div>
  );
};

const getCurrentUserId = () => {
  if (typeof window !== "undefined") {
    // Debug: Check all localStorage keys
    console.log("All localStorage keys:", Object.keys(localStorage));
    
    // Try different possible keys for user object
    const possibleKeys = ["user", "currentUser", "userData", "authUser"];
    
    for (const key of possibleKeys) {
      const userData = localStorage.getItem(key);
      console.log(`localStorage ${key}:`, userData);
      
      if (userData) {
        try {
          const parsedUser = JSON.parse(userData);
          console.log(`Parsed ${key}:`, parsedUser);
          if (parsedUser && parsedUser._id) {
            console.log(`Found user ID: ${parsedUser._id}`);
            return parsedUser._id;
          }
        } catch (e) {
          console.log(`Error parsing ${key}:`, e);
        }
      }
    }
    
    // Fallback: try direct ID keys
    return localStorage.getItem("userId") || 
           localStorage.getItem("user_id") || 
           localStorage.getItem("id") || 
           localStorage.getItem("currentUserId");
  }
  return null;
};

const getAuthToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
};

const getAuthHeaders = () => {
  const token = getAuthToken();
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

const Messages = () => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingChats, setLoadingChats] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);

  const currentUserId = getCurrentUserId();
  // Temporary hardcode for testing - replace with actual user ID
  // const currentUserId = "683b9db68a6a884e4dbd3ecc"; // Uncomment this line to test

  // Debug logging
  console.log("Current User ID:", currentUserId);

  useEffect(() => {
    const fetchChats = async () => {
      setLoadingChats(true);
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/chat`,
          getAuthHeaders()
        );
        setChats(res.data.chats || []);
      } catch (err) {
        setError("Failed to load chats");
        console.error(err);
      }
      setLoadingChats(false);
    };
    fetchChats();
  }, []);

  const handleChatClick = useCallback(async (chat) => {
    setSelectedChat(chat);
    setLoadingMessages(true);
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/chat/${chat._id}/messages`,
        getAuthHeaders()
      );
      setMessages(res.data.messages || []);
    } catch (err) {
      setError("Failed to load messages");
      console.error(err);
    }
    setLoadingMessages(false);
  }, []);

  const sendMessage = async (text) => {
    try {
      const token = getAuthToken();
      if (!token || !selectedChat?._id) return;

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}/api/v1/chat/${selectedChat._id}/message`,
        { text },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages((prev) => [...prev, res.data.message]);
    } catch (err) {
      console.error("Send message error:", err?.response?.data || err.message);
    }
  };

  const handleBack = () => {
    setSelectedChat(null);
    setMessages([]);
  };

  const filteredChats = chats.filter((chat) => {
    const otherUser = chat.participants.find((u) => u._id !== currentUserId);
    const name = otherUser
      ? `${otherUser.first_name} ${otherUser.last_name}`.toLowerCase()
      : "";
    return name.includes(search.toLowerCase());
  });

  return (
    <div className="flex flex-col sm:flex-row rounded-xl shadow-md h-[90vh] max-h-[70vh] overflow-hidden">
      {/* Chat List */}
      <div
        className={`w-full sm:w-64 bg-gray-100 h-full flex-shrink-0 overflow-y-auto ${
          selectedChat ? "hidden sm:block" : "block"
        }`}
      >
        <div className="p-5">
          <SearchInput
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {loadingChats ? (
          <div className="p-5 text-center text-gray-400">Loading...</div>
        ) : filteredChats.length === 0 ? (
          <div className="p-5 text-center text-gray-400">No conversations</div>
        ) : (
          filteredChats.map((chat) => {
            const otherUser = chat.participants.find(
              (u) => u._id !== currentUserId
            );
            return (
              <div
                key={chat._id}
                className="px-5 hover:bg-white cursor-pointer w-full"
                onClick={() => handleChatClick(chat)}
              >
                <div className="flex items-center space-x-3 py-2">
                  <div className="relative h-10 w-10 rounded-full overflow-hidden">
                    <Image
                      src={otherUser?.avatar || fallbackAvatar}
                      alt={otherUser?.first_name || "User"}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="text-sm">
                    {otherUser
                      ? `${otherUser.first_name} ${otherUser.last_name}`
                      : "Unknown user"}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Chat Window */}
      <div
        className={`flex-1 bg-white flex flex-col h-full ${
          selectedChat ? "block" : "hidden sm:flex"
        }`}
      >
        {selectedChat ? (
          <>
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center p-2 border-b">
              <div className="p-5 text-xl font-semibold flex items-center space-x-3">
                <button
                  onClick={handleBack}
                  className="sm:hidden mr-2 text-lg font-bold"
                >
                  ⬅
                </button>
                <div className="relative h-10 w-10 rounded-full overflow-hidden">
                  <Image
                    src={
                      selectedChat.participants.find(
                        (u) => u._id !== currentUserId
                      )?.avatar || fallbackAvatar
                    }
                    alt={
                      selectedChat.participants.find(
                        (u) => u._id !== currentUserId
                      )?.first_name || "User"
                    }
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-sm">
                  {selectedChat.participants
                    .filter((u) => u._id !== currentUserId)
                    .map((u) => `${u.first_name} ${u.last_name}`)
                    .join(", ")}
                </p>
                <div className="h-2 w-2 bg-green rounded-full"></div>
              </div>
              <div className="pr-2 flex-1">
                <ItemSection adRefs={selectedChat.adRefs} />
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 bg-gray-50">
              {loadingMessages ? (
                <div className="text-center text-gray-400">Loading messages...</div>
              ) : messages.length === 0 ? (
                <div className="text-center text-gray-400">No messages</div>
              ) : (
                messages.map((msg) => {
                  const isCurrentUser = msg.senderId === currentUserId;
                  // Debug logging for each message
                  console.log(`Message from ${msg.senderId}, Current user: ${currentUserId}, Is current user: ${isCurrentUser}`);
                  
                  return (
                    <div
                      key={msg._id}
                      className={`mb-4 flex ${isCurrentUser ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          isCurrentUser
                            ? "bg-green-100 text-green-900 rounded-tl-none"
                            : "bg-blue-100 text-blue-900 rounded-tr-none"
                        }`}
                      >
                        <div className="text-sm">{msg.text}</div>
                        <div className="text-xs text-gray-500 mt-1 text-right">
                          {new Date(msg.createdAt).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Chat input box */}
            <ChatBox onSend={sendMessage} />
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 text-center p-4">
            Select a user to start conversation
          </div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-4 py-2 rounded shadow">
          {error}
        </div>
      )}
    </div>
  );
};

export default Messages;