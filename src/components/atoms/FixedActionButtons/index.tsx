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

// Function reference that will be defined in the component
let toggleChat: () => void;

// Contact options
const contactOptions = [
  {
    id: "call",
    name: "Gọi điện",
    icon: <PhoneIcon className="h-6 w-6 text-blue-600" />,
    url: "tel:1900232389",
    bgColor: "bg-blue-100",
  },
  {
    id: "zalo",
    name: "Chat Zalo",
    icon: "/images/social/zalo.png",
    url: "https://zalo.me/0987654321", // Update with real Zalo link
    bgColor: "bg-blue-100",
  },
  {
    id: "messenger",
    name: "Messenger",
    icon: "/images/social/messenger.png",
    url: "https://m.me/vietnamtickets", // Update with real Messenger link
    bgColor: "bg-blue-100",
  },
  {
    id: "email",
    name: "Email",
    icon: <EnvelopeIcon className="h-6 w-6 text-blue-600" />,
    url: "mailto:info@vietnamtickets.vn",
    bgColor: "bg-blue-100",
  },
  {
    id: "livechat",
    name: "Live Chat",
    icon: <ChatBubbleLeftRightIcon className="h-6 w-6 text-blue-600" />,
    bgColor: "bg-blue-100",
    action: function() {
      toggleChat();
    },
  },
  {
    id: "skype",
    name: "Skype",
    icon: "/images/social/skype.png",
    url: "skype:vietnamtickets?chat", // Update with real Skype username
    bgColor: "bg-blue-100",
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
  
  // Get state from modal store
  const isModalOpen = useModalStore((state) => state.isModalOpen);
  const showFixedButtons = useModalStore((state) => state.showFixedButtons);
  const showFixedButtonsMenu = useModalStore((state) => state.showFixedButtonsMenu);
  const showChat = useModalStore((state) => state.showChat);
  const setShowFixedButtonsMenu = useModalStore((state) => state.setShowFixedButtonsMenu);
  const setShowChat = useModalStore((state) => state.setShowChat);
  const buttonsPosition = useModalStore((state) => state.buttonsPosition);
  const hideFixedButtonsInPage = useModalStore((state) => state.hideFixedButtonsInPage);
  const toggleChatFromStore = useModalStore((state) => state.toggleChat);

  // Set up toggleChat function to use in component and for contactOptions
  toggleChat = () => {
    toggleChatFromStore();
  };

  // Check if the component should render based on conditions
  const shouldRender = showFixedButtons || isOpen || showFixedButtonsMenu;
  // Check if modal should block rendering of fixed buttons
  const isBlockedByModal = isModalOpen;

  // Special case: We should still show the contact menu even on pages where fixed buttons are hidden
  const forceShowContactMenu = showFixedButtonsMenu && hideFixedButtonsInPage;

  // If menu should be shown through external control, set isOpen
  useEffect(() => {
    if (showFixedButtonsMenu) {
      setIsOpen(true);
      // Không cần tự động reset flag sau một khoảng thời gian ngắn
      // Chỉ reset khi người dùng đóng modal
    }
  }, [showFixedButtonsMenu]);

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

  // Update isChatOpen to use the global state
  useEffect(() => {
    setIsChatOpen(showChat);
  }, [showChat]);

  // Toggle contact options panel with proper handling
  const toggleContactPanel = (e: React.MouseEvent) => {
    // Prevent default behavior
    e.preventDefault();
    e.stopPropagation();

    // Toggle isOpen state
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);
    
    // Reset showFixedButtonsMenu in store when closing modal
    // This ensures we can open it again on next click
    if (!newIsOpen) {
      setShowFixedButtonsMenu(false);
    }
  };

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
  const handleLiveChatClick = () => {
    toggleChat();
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
          <div className="text-center mb-6">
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

          {/* Contact options grid - Improved for mobile touch */}
          <div className="grid grid-cols-2 gap-4">
            {contactOptions.map((option, index) => (
              <motion.a
                key={option.id}
                href={option.url}
                onClick={
                  option.action
                    ? (e) => {
                        e.preventDefault();
                        if (option.action) {
                          option.action();
                        }
                        toggleContactPanel(e); // Close modal after selecting option
                      }
                    : undefined
                }
                target={option.url && option.id !== "call" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex flex-col items-center text-center cursor-pointer shadow-lg touch-manipulation"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 + index * 0.08 }}
                whileHover={{
                  scale: 1.03,
                  backgroundColor: "rgba(255,255,255,0.3)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center ${
                    option.bgColor || "bg-white"
                  } mb-2 shadow-md`}
                >
                  {typeof option.icon === "string" ? (
                    <div className="w-7 h-7 relative">
                      <Image
                        src={option.icon}
                        alt={option.name}
                        fill
                        sizes="28px"
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <div className="scale-110">
                      {option.icon}
                    </div>
                  )}
                </div>
                <span className="text-white font-medium text-base mt-1">
                  {option.name}
                </span>
              </motion.a>
            ))}
          </div>

          {/* Close button - Enhanced for better touch experience */}
          <motion.button
            onClick={toggleContactPanel}
            className="mt-6 w-full bg-white/20 hover:bg-white/30 text-white py-4 rounded-xl font-medium shadow-lg text-lg touch-manipulation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Đóng
          </motion.button>
        </div>
      </div>,
      document.body
    );
  };

  // Generate position classes based on customPosition
  const positionClasses =
    customPosition === "top"
      ? "top-20 sm:top-24" // Position below header with some margin, adjust values as needed
      : "bottom-6"; // Keep the original bottom positioning

  // Instead of returning null when we shouldn't render, we'll return early with an empty fragment
  if (!shouldRender || isBlockedByModal || (!forceShowContactMenu && hideFixedButtonsInPage)) {
    return <></>;
  }

  return (
    <>
      <div className={`fixed right-6 ${positionClasses} z-[1000] ${className}`}>
        {/* Main contact button with dynamic icon and pulse effect */}
        <motion.button
          onClick={toggleContactPanel}
          className="relative z-[1000] rounded-full bg-blue-600 p-4 sm:p-3.5 text-white shadow-lg flex items-center justify-center touch-manipulation" 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          aria-label="Mở tùy chọn liên hệ"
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
            } right-4 sm:right-6 w-[calc(100%-2rem)] sm:w-96 max-h-[70vh] sm:h-[28rem] bg-white rounded-xl shadow-2xl z-40 flex flex-col overflow-hidden border border-gray-200`}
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
                className="text-white hover:text-gray-200 p-2 -mr-2 transition-colors touch-manipulation"
                aria-label="Đóng cửa sổ chat"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Chat Messages - Improved scrolling */}
            <div className="flex-1 p-3 sm:p-4 overflow-y-auto bg-gray-50 custom-scrollbar">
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

            {/* Chat Input - Enhanced for mobile */}
            <form
              onSubmit={handleSubmit}
              className="p-2 sm:p-3 border-t border-gray-200 bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Nhập tin nhắn của bạn..."
                className="flex-1 bg-gray-100 border border-gray-200 rounded-full py-2 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className={`rounded-full p-2.5 ${siteConfig.colors.primary[600]} text-white touch-manipulation ${
                  !newMessage.trim() ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={!newMessage.trim()}
                aria-label="Gửi tin nhắn"
              >
                <PaperAirplaneIcon className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FixedActionButtons;
