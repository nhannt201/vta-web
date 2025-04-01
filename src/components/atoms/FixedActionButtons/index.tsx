"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import {
  PhoneIcon,
  EnvelopeIcon,
  XMarkIcon,
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  UserIcon,
} from "@heroicons/react/24/solid";
import { SparklesIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import useModalStore from "@/store/useModalStore";

interface FixedActionButtonsProps {
  className?: string;
  customPosition?: "top" | "bottom"; // Add support for custom positioning
}

// Chat message interface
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

const FixedActionButtons: React.FC<FixedActionButtonsProps> = ({
  className = "",
  customPosition,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeIcon, setActiveIcon] = useState<"phone" | "chat">("phone");

  // Chat state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const isAnyModalOpen = useModalStore((state) => state.isAnyModalOpen);
  const isModalOpen = useModalStore((state) => state.isModalOpen);

  // Contact options with optimized icons and colors including chat
  const contactOptions = [
    {
      id: "live-chat",
      name: "Live Chat",
      icon: <ChatBubbleLeftRightIcon className="h-5 w-5 text-white" />,
      action: () => {
        setIsChatOpen(true);
        setIsOpen(false);
      },
      bgColor: "bg-blue-600", // Changed to a fixed blue color for better visibility
    },
    {
      id: "messenger",
      name: "Messenger",
      icon: "/images/social/messenger.png",
      url: "https://m.me/VietnamTicketGlobal/",
    },
    {
      id: "zalo",
      name: "Zalo",
      icon: "/images/social/zalo.png",
      url: "https://zalo.me/0984616129",
    },
    {
      id: "skype",
      name: "Skype",
      icon: "/images/social/skype.png",
      url: "skype:vanessbooking01?chat",
    },
    {
      id: "email",
      name: "Email",
      icon: <EnvelopeIcon className="h-5 w-5 text-white" />,
      url: "mailto:info@vietnam-tickets.com",
      bgColor: "bg-red-500",
    },
    {
      id: "call",
      name: "Gọi ngay",
      icon: <PhoneIcon className="h-5 w-5 text-white" />,
      url: "tel:19003173",
      bgColor: "bg-green-600",
    },
  ];

  // Wait for component to mount for client-side portal rendering
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Improved mobile detection with SSR handling
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || customPosition === "top");
    };

    // Initial check (only in browser)
    if (typeof window !== "undefined") {
      checkMobile();

      // Add resize listener
      window.addEventListener("resize", checkMobile);

      // Cleanup
      return () => window.removeEventListener("resize", checkMobile);
    }
  }, [customPosition]);

  // Toggle contact options panel with proper handling
  const toggleContactPanel = (e: React.MouseEvent) => {
    // Prevent default behavior
    e.preventDefault();
    e.stopPropagation();

    setIsOpen(!isOpen);

    // Do not add any body classes or manipulate scrolling
    // This is what's causing the jump to the top issue
  };

  // Cleanup class when component unmounts
  useEffect(() => {
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, []);

  // Cycle between phone and chat icons
  useEffect(() => {
    const iconInterval = setInterval(() => {
      setActiveIcon((prev) => (prev === "phone" ? "chat" : "phone"));
    }, 5000);

    return () => clearInterval(iconInterval);
  }, []);

  // Cleanup on unmount or when component updates
  useEffect(() => {
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, []);

  // Handle chat functionality
  // Simulate typing indicator when agent is "responding"
  useEffect(() => {
    if (
      isChatOpen &&
      messages.length > 0 &&
      messages[messages.length - 1].isUser
    ) {
      setIsTyping(true);

      // Simulate delay before agent responds
      const timer = setTimeout(() => {
        setIsTyping(false);

        // Generate mock response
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
    }
  }, [isChatOpen, messages]);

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
      // Add user message
      addMessage({
        id: Date.now().toString(),
        content: newMessage,
        isUser: true,
        timestamp: new Date(),
      });

      // Clear input
      setNewMessage("");
    }
  };

  // Toggle chat open/closed
  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  const userMessageBgColor = `bg-[${siteConfig.colors.primary[600]}]`;

  // Render mobile modal using portal without affecting scroll position
  const renderMobileModal = () => {
    if (!isMounted || !isOpen || !isMobile) return null;

    return createPortal(
      <div
        className="fixed inset-0 bg-gray-900/90 backdrop-blur-md z-[9999] flex items-center overflow-y-auto py-10 px-4"
        style={{
          // This positioning ensures the modal appears where you are on the page
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            toggleContactPanel(e);
          }
        }}
      >
        <div className="w-full max-w-md mx-auto my-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              className="inline-flex rounded-full bg-blue-600/20 p-3 mb-4"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <ChatBubbleLeftRightIcon className="h-10 w-10 text-blue-400" />
            </motion.div>
            <motion.h2
              className="text-white text-2xl font-bold"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              Liên hệ với chúng tôi
            </motion.h2>
            <motion.p
              className="text-gray-300 mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              Chọn phương thức liên hệ phù hợp
            </motion.p>
          </div>

          {/* Contact options grid with better spacing */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            {contactOptions.map((option, index) => (
              <motion.a
                key={option.id}
                href={option.url}
                onClick={
                  option.action
                    ? (e) => {
                        e.preventDefault();
                        // Fix ESLint warning by properly calling the function
                        if (option.action) {
                          option.action();
                        }
                      }
                    : undefined
                }
                target={
                  option.url && option.id !== "call" ? "_blank" : undefined
                }
                rel="noopener noreferrer"
                className="bg-white/20 backdrop-blur-sm rounded-xl p-5 flex flex-col items-center text-center cursor-pointer shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 + index * 0.08 }}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(255,255,255,0.3)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    option.bgColor || "bg-white"
                  } mb-3 shadow-md`}
                >
                  {typeof option.icon === "string" ? (
                    <div className="w-8 h-8 relative">
                      <Image
                        src={option.icon}
                        alt={option.name}
                        fill
                        sizes="32px"
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    option.icon
                  )}
                </div>
                <span className="text-white font-medium text-lg">
                  {option.name}
                </span>
              </motion.a>
            ))}
          </div>

          {/* Close button with improved styling */}
          <motion.button
            onClick={toggleContactPanel}
            className="mt-6 w-full bg-white/20 hover:bg-white/30 text-white py-4 rounded-xl font-medium shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Đóng
          </motion.button>
        </div>
      </div>,
      document.body
    );
  };

  // Nếu có modal đang mở, không hiển thị fixed buttons
  if (isModalOpen) {
    return null;
  }

  // Generate position classes based on customPosition
  const positionClasses =
    customPosition === "top"
      ? "top-20 sm:top-24" // Position below header with some margin, adjust values as needed
      : "bottom-6"; // Keep the original bottom positioning

  return (
    <>
      <div className={`fixed right-6 ${positionClasses} z-[1000] ${className}`}>
        {/* Main contact button with dynamic icon and pulse effect */}
        <motion.button
          onClick={toggleContactPanel}
          className="relative z-[1000] rounded-full bg-blue-600 p-3.5 text-white shadow-lg flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          {/* Animated content with fixed size to prevent button expansion */}
          <div className="relative h-6 w-6">
            {/* Animated Phone/Chat Icon - only show when not open */}
            <AnimatePresence mode="wait">
              {!isOpen ? (
                <motion.div
                  key={activeIcon}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, rotateY: -90 }}
                  animate={{
                    opacity: 1,
                    rotateY: 0,
                    rotate:
                      activeIcon === "phone" ? [0, -10, 10, -10, 10, 0] : 0,
                  }}
                  exit={{ opacity: 0, rotateY: 90 }}
                  transition={{
                    duration: 0.3,
                    rotate: {
                      duration: 2,
                      repeat: activeIcon === "phone" ? Infinity : 0,
                      repeatDelay: 3,
                    },
                  }}
                >
                  {activeIcon === "phone" ? (
                    <PhoneIcon className="h-6 w-6" />
                  ) : (
                    <ChatBubbleLeftRightIcon className="h-6 w-6" />
                  )}
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* X icon when open */}
            <AnimatePresence mode="wait">
              {isOpen && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <XMarkIcon className="h-6 w-6" />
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

        {/* Mobile modal rendered via portal */}
        {renderMobileModal()}

        {/* Desktop popover with improved styling */}
        {!isMobile && (
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl border border-gray-200 w-64 overflow-hidden z-[999]"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="p-3 bg-blue-600 text-white">
                  <h3 className="text-sm font-semibold">
                    Liên hệ với chúng tôi
                  </h3>
                </div>

                <div className="p-2">
                  {contactOptions.map((option, index) => (
                    <motion.a
                      key={option.id}
                      href={option.url}
                      onClick={option.action ? option.action : undefined}
                      target={
                        option.url && option.id !== "call"
                          ? "_blank"
                          : undefined
                      }
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-2.5 hover:bg-gray-50 rounded-md transition-colors cursor-pointer"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: 0.05 * index }}
                      whileHover={{ x: 3 }}
                    >
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center ${
                          option.bgColor || "bg-white border border-gray-200"
                        }`}
                      >
                        {typeof option.icon === "string" ? (
                          <div className="w-5 h-5 relative">
                            <Image
                              src={option.icon}
                              alt={option.name}
                              fill
                              sizes="20px"
                              className="object-contain"
                            />
                          </div>
                        ) : (
                          option.icon
                        )}
                      </div>
                      <span className="text-sm font-medium text-gray-800">
                        {option.name}
                      </span>
                    </motion.a>
                  ))}
                </div>

                {/* Arrow pointing to the main button */}
                <div className="absolute right-5 -bottom-2 w-4 h-4 bg-white rotate-45 border-r border-b border-gray-200" />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            className={`fixed ${
              customPosition === "top"
                ? "top-32 sm:top-36" // Position below the button when at top
                : "bottom-24" // Keep original bottom positioning
            } right-6 w-80 sm:w-96 h-96 sm:h-[28rem] bg-white rounded-xl shadow-2xl z-40 flex flex-col overflow-hidden border border-gray-200`}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {/* Chat Header */}
            <div className="bg-blue-600 text-white p-3 flex items-center justify-between">
              <div className="flex items-center">
                <div className="relative h-8 w-8 mr-3">
                  {/* Always use icon instead of image */}
                  <div className="h-8 w-8 rounded-full bg-blue-700 flex items-center justify-center">
                    <UserIcon className="h-5 w-5 text-white" />
                  </div>
                  {agentInfo.isOnline && (
                    <div className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div>
                  <h3 className="font-medium text-sm">{agentInfo.name}</h3>
                  <p className="text-xs flex items-center mt-0.5">
                    <span
                      className={`inline-block h-2 w-2 rounded-full mr-1.5 ${
                        agentInfo.isOnline ? "bg-green-400" : "bg-gray-400"
                      }`}
                    ></span>
                    {agentInfo.isOnline ? "Đang trực tuyến" : "Ngoại tuyến"}
                  </p>
                </div>
              </div>
              <button
                onClick={toggleChat}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 custom-scrollbar">
              <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] px-3 py-2 rounded-lg ${
                        message.isUser
                          ? `${userMessageBgColor} text-white rounded-br-none`
                          : "bg-white text-gray-800 rounded-bl-none border border-gray-200"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <div
                        className={`text-[10px] mt-1 ${
                          message.isUser ? "text-blue-200" : "text-gray-500"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white text-gray-800 px-3 py-2 rounded-lg rounded-bl-none border border-gray-200 max-w-[80%]">
                      <div className="flex space-x-1 items-center h-5">
                        <motion.div
                          className="w-2 h-2 bg-gray-400 rounded-full"
                          animate={{ y: [0, -5, 0] }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.8,
                            delay: 0,
                          }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-gray-400 rounded-full"
                          animate={{ y: [0, -5, 0] }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.8,
                            delay: 0.2,
                          }}
                        />
                        <motion.div
                          className="w-2 h-2 bg-gray-400 rounded-full"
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

            {/* Chat Input */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-gray-200 p-3 bg-white"
            >
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Nhập tin nhắn của bạn..."
                  className="flex-1 border border-gray-300 rounded-l-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-3 py-2 rounded-r-lg hover:bg-blue-700 transition-colors"
                >
                  <PaperAirplaneIcon className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-2 text-xs text-center text-gray-500 flex items-center justify-center">
                <SparklesIcon className="h-3 w-3 mr-1 text-blue-500" />
                <span>Vietnam Tickets Live Chat</span>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FixedActionButtons;
