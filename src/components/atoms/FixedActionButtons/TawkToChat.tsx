"use client";

import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import {
  ChatBubbleLeftRightIcon,
  XMarkIcon,
  PaperAirplaneIcon,
  UserIcon,
} from "@heroicons/react/24/solid";
import { SparklesIcon } from "@heroicons/react/24/outline";

import {
  startChatSession,
  sendMessage,
  checkAgentAvailability,
  endChatSession,
  ChatSession,
} from "@/utils/tawkApi";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

// Agent info
const agentInfo = {
  name: "Hỗ trợ viên Vietnam Tickets",
  avatar: "", // Remove image reference, will use icon instead
  isOnline: true,
};

// Initial welcome messages
const initialMessages: Message[] = [
  {
    id: "1",
    content: "Xin chào! Tôi là trợ lý ảo của Vietnam Tickets.",
    isUser: false,
    timestamp: new Date(),
  },
  {
    id: "2",
    content:
      "Tôi có thể giúp gì cho bạn về đặt vé máy bay, khách sạn hoặc tour du lịch?",
    isUser: false,
    timestamp: new Date(Date.now() + 1000),
  },
];

const TawkToChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [chatSession, setChatSession] = useState<ChatSession | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Initialize chat session when opened
  useEffect(() => {
    let isMounted = true;

    const initChat = async () => {
      if (isOpen && !chatSession) {
        setIsLoading(true);
        setError(null);

        try {
          // Check if there's a visitorId in localStorage
          const storedVisitorId = localStorage.getItem("tawk_visitor_id");

          // Start a new chat session with the Tawk.to API
          const session = await startChatSession(storedVisitorId || undefined);

          if (isMounted) {
            // Save the session details
            setChatSession(session);

            // Store visitorId for future sessions
            localStorage.setItem("tawk_visitor_id", session.visitorId);

            // Check if agents are available
            await updateAgentAvailability();
          }
        } catch (err) {
          console.error("Chat session initialization error:", err);
          if (isMounted) {
            setError(
              "Không thể kết nối với dịch vụ chat. Vui lòng thử lại sau.",
            );
          }
        } finally {
          if (isMounted) {
            setIsLoading(false);
          }
        }
      }
    };

    initChat();

    return () => {
      isMounted = false;
    };
  }, [isOpen, chatSession]);

  // Check agent availability via API
  const updateAgentAvailability = async () => {
    try {
      const isAvailable = await checkAgentAvailability();

      // Update the agent info with actual availability
      agentInfo.isOnline = isAvailable;

      return isAvailable;
    } catch (err) {
      console.error("Failed to check agent availability:", err);
      return false;
    }
  };

  // Send message to Tawk.to API
  const sendMessageToTawk = async (messageText: string) => {
    if (!chatSession) {
      setError("Phiên chat chưa được khởi tạo. Vui lòng thử lại.");
      return;
    }

    try {
      await sendMessage(
        chatSession.sessionId,
        chatSession.visitorId,
        messageText,
      );

      // Message was sent successfully
      // In a real scenario, responses would come via webhooks or websockets
      // For now, we'll simulate the typing indicator and response
      simulateAgentResponse();
    } catch (err) {
      console.error("Failed to send message:", err);
      setError("Không thể gửi tin nhắn. Vui lòng thử lại.");
    }
  };

  // Simulate agent response (in a real app, this would be replaced with webhooks/websockets)
  const simulateAgentResponse = () => {
    setIsTyping(true);

    // Simulate delay before agent responds
    const timer = setTimeout(() => {
      setIsTyping(false);

      // Generate response
      const responses = [
        "Cảm ơn bạn đã liên hệ với Vietnam Tickets. Chúng tôi có thể giúp gì cho bạn?",
        "Dạ vâng, tôi hiểu câu hỏi của bạn. Cho phép tôi kiểm tra thông tin này.",
        "Hiện tại chúng tôi có nhiều ưu đãi đặc biệt cho các chuyến bay đến Đà Nẵng, Phú Quốc và Nha Trang.",
        "Bạn có thể cung cấp thêm thông tin chi tiết về lịch trình du lịch của mình không?",
      ];

      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];

      addMessage({
        id: Date.now().toString(),
        content: randomResponse,
        isUser: false,
        timestamp: new Date(),
      });
    }, 2000);

    return () => clearTimeout(timer);
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Add a new message to the chat
  const addMessage = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  // Handle message submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (newMessage.trim()) {
      // Create new message object
      const messageObj = {
        id: Date.now().toString(),
        content: newMessage,
        isUser: true,
        timestamp: new Date(),
      };

      // Add to UI
      addMessage(messageObj);

      // Send to Tawk.to API
      const messageToSend = newMessage;
      setNewMessage(""); // Clear input

      // Send to API
      sendMessageToTawk(messageToSend);
    }
  };

  // Toggle chat open/closed
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Clean up on unmount - end chat session if active
  useEffect(() => {
    return () => {
      if (chatSession) {
        endChatSession(chatSession.sessionId, chatSession.visitorId).catch(
          (err) => console.error("Failed to end chat session:", err),
        );
      }
    };
  }, [chatSession]);

  // Check if mobile for responsive UI
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Only run in browser context
    if (typeof window !== "undefined") {
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }
  }, []);

  // Update body style when chat is opened
  useEffect(() => {
    if (isOpen) {
      // Use a CSS class instead of direct style manipulation to prevent layout shifts
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }

    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [isOpen]);

  // Set isMounted to true after component is mounted (for SSR compatibility)
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Render chat window using portal for mobile
  const renderChatWindow = () => {
    if (!isOpen || !isMounted) return null;

    const content = (
      <motion.div
        className={`fixed ${
          isMobile
            ? "inset-0 rounded-none z-[9999]"
            : "bottom-36 right-6 w-80 sm:w-96 h-96 sm:h-[28rem] rounded-xl z-40"
        } bg-white shadow-2xl flex flex-col overflow-hidden`}
        initial={isMobile ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.9 }}
        animate={isMobile ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
        exit={isMobile ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.9 }}
        transition={{ duration: 0.3 }}
      >
        {/* Chat Header with responsive sizing */}
        <div
          className={`bg-teal-600 text-white ${isMobile ? "p-4" : "p-3"} flex items-center justify-between`}
        >
          <div className="flex items-center">
            <div
              className={`relative ${isMobile ? "h-10 w-10" : "h-8 w-8"} mr-3`}
            >
              {/* Agent avatar with responsive sizing */}
              <div
                className={`${isMobile ? "h-10 w-10" : "h-8 w-8"} rounded-full bg-teal-700 flex items-center justify-center`}
              >
                <UserIcon
                  className={`${isMobile ? "h-6 w-6" : "h-5 w-5"} text-white`}
                />
              </div>
              {agentInfo.isOnline && (
                <div
                  className={`absolute -right-0.5 -bottom-0.5 ${isMobile ? "h-3 w-3" : "h-2.5 w-2.5"} bg-green-500 rounded-full border-2 border-white`}
                />
              )}
            </div>
            <div>
              <h3
                className={`font-medium ${isMobile ? "text-base" : "text-sm"}`}
              >
                {agentInfo.name}
              </h3>
              <p
                className={`${isMobile ? "text-sm" : "text-xs"} flex items-center mt-0.5`}
              >
                <span
                  className={`inline-block ${isMobile ? "h-2.5 w-2.5" : "h-2 w-2"} rounded-full mr-1.5 ${agentInfo.isOnline ? "bg-green-400" : "bg-gray-400"}`}
                ></span>
                {agentInfo.isOnline ? "Đang trực tuyến" : "Ngoại tuyến"}
              </p>
            </div>
          </div>
          <button
            onClick={toggleChat}
            className="text-white hover:text-gray-200 transition-colors p-1"
            aria-label="Đóng chat"
          >
            <XMarkIcon className={`${isMobile ? "h-7 w-7" : "h-5 w-5"}`} />
          </button>
        </div>

        {/* Loading or Error Messages with responsive sizing */}
        {isLoading && (
          <div
            className={`bg-blue-50 ${isMobile ? "p-3 text-base" : "p-2 text-sm"} text-blue-600 text-center border-b border-blue-100 flex justify-center items-center`}
          >
            <svg
              className={`animate-spin -ml-1 mr-2 ${isMobile ? "h-5 w-5" : "h-4 w-4"} text-blue-600`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Đang kết nối...
          </div>
        )}

        {error && !isLoading && (
          <div
            className={`bg-red-50 ${isMobile ? "p-3 text-base" : "p-2 text-sm"} text-red-600 text-center border-b border-red-100`}
          >
            {error}
            <button
              className={`ml-2 text-red-700 hover:underline ${isMobile ? "text-sm" : "text-xs"} font-medium`}
              onClick={() => {
                setError(null);
                setChatSession(null); // Reset session to trigger reinitialize
              }}
            >
              Thử lại
            </button>
          </div>
        )}

        {/* Chat Messages with improved spacing and text size */}
        <div
          className={`flex-1 ${isMobile ? "p-5" : "p-4"} overflow-y-auto bg-gray-50 custom-scrollbar`}
        >
          <div className={`space-y-${isMobile ? "4" : "3"}`}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] ${isMobile ? "px-4 py-3" : "px-3 py-2"} rounded-lg ${
                    message.isUser
                      ? "bg-teal-600 text-white rounded-br-none"
                      : "bg-white text-gray-800 rounded-bl-none border border-gray-200"
                  }`}
                >
                  <p className={isMobile ? "text-base" : "text-sm"}>
                    {message.content}
                  </p>
                  <div
                    className={`${isMobile ? "text-xs" : "text-[10px]"} mt-1 ${message.isUser ? "text-teal-200" : "text-gray-500"}`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing indicator with responsive sizing */}
            {isTyping && (
              <div className="flex justify-start">
                <div
                  className={`bg-white text-gray-800 ${isMobile ? "px-4 py-3" : "px-3 py-2"} rounded-lg rounded-bl-none border border-gray-200 max-w-[85%]`}
                >
                  <div className="flex space-x-2 items-center h-5">
                    <motion.div
                      className={`${isMobile ? "w-2.5 h-2.5" : "w-2 h-2"} bg-gray-400 rounded-full`}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8, delay: 0 }}
                    />
                    <motion.div
                      className={`${isMobile ? "w-2.5 h-2.5" : "w-2 h-2"} bg-gray-400 rounded-full`}
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.8,
                        delay: 0.2,
                      }}
                    />
                    <motion.div
                      className={`${isMobile ? "w-2.5 h-2.5" : "w-2 h-2"} bg-gray-400 rounded-full`}
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.8,
                        delay: 0.4,
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Invisible element to scroll to */}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Chat Input with better mobile layout and consistent sizing */}
        <form
          onSubmit={handleSubmit}
          className={`border-t border-gray-200 ${isMobile ? "p-4" : "p-3"} bg-white chat-input-wrapper`}
        >
          <div className="flex items-center">
            <input
              type="text"
              placeholder="Nhập tin nhắn của bạn..."
              className={`flex-1 border border-gray-300 rounded-l-lg ${
                isMobile ? "px-4 text-base" : "px-3 text-sm"
              } focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                isMobile ? "h-12" : "h-10"
              }`}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              disabled={isLoading || (!chatSession && !isLoading)}
              style={{ lineHeight: "normal" }} // Fix vertical alignment
            />
            <button
              type="submit"
              className={`bg-teal-600 text-white ${
                isMobile ? "px-4" : "px-3"
              } rounded-r-lg transition-colors flex items-center justify-center ${
                isLoading || (!chatSession && !isLoading)
                  ? "opacity-60 cursor-not-allowed"
                  : "hover:bg-teal-700"
              } ${isMobile ? "min-w-[48px] h-12" : "min-w-[40px] h-10"} chat-button-send`}
              disabled={isLoading || (!chatSession && !isLoading)}
            >
              <PaperAirplaneIcon
                className={`${isMobile ? "h-6 w-6" : "h-5 w-5"}`}
              />
            </button>
          </div>
          <div
            className={`mt-2 ${isMobile ? "text-sm" : "text-xs"} text-center text-gray-500 flex items-center justify-center`}
          >
            <SparklesIcon
              className={`${isMobile ? "h-4 w-4" : "h-3 w-3"} mr-1 text-teal-500`}
            />
            <span>Vietnam Tickets Live Chat</span>
          </div>
        </form>
      </motion.div>
    );

    // Use portal for mobile, regular rendering for desktop
    if (isMobile) {
      return createPortal(content, document.body);
    }

    return content;
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={toggleChat}
        className="fixed right-6 bottom-20 z-[1000] h-13 w-13 rounded-full bg-teal-600 p-3.5 text-white shadow-lg flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className="relative h-6 w-6">
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <XMarkIcon className="h-6 w-6" />
              </motion.div>
            ) : (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, rotateY: -90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: 90 }}
                transition={{ duration: 0.3 }}
              >
                <ChatBubbleLeftRightIcon className="h-6 w-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Pulse effect */}
        <motion.div
          className="absolute inset-0 rounded-full border border-white"
          initial={{ opacity: 0, scale: 1 }}
          animate={{
            opacity: [0, 0.4, 0],
            scale: [1, 1.5, 1.8],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
      </motion.button>

      {/* Chat Window - Fix the syntax error with AnimatePresence */}
      <AnimatePresence>{isOpen && renderChatWindow()}</AnimatePresence>
    </>
  );
};

export default TawkToChat;
