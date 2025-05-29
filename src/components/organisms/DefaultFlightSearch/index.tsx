'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowPathRoundedSquareIcon, ArrowLongRightIcon } from '@heroicons/react/24/outline';
import { Plane, Cloud, Star, Sparkles, Heart, MapPin, Clock, CreditCard } from 'lucide-react';
import FlightSearchFormV2 from '../../molecules/SearchForm/FlightSearchFormV2';
import { DefaultFlightSearchContent } from '@/types/staticPage';
import useModalStore from '@/store/useModalStore';

// Icon mapping for dynamic icons
const iconMap = {
    Sparkles,
    Clock,
    CreditCard,
    Plane,
    Cloud,
    Star,
    Heart,
    MapPin,
};

interface DefaultFlightSearchProps {
    content?: DefaultFlightSearchContent;
}

const DefaultFlightSearch: React.FC<DefaultFlightSearchProps> = ({ content }) => {
    const setButtonsPosition = useModalStore(state => state.setButtonsPosition);

    const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 300], [0, -50]);
    // Comment out unused variable to fix the lint error
    // const y2 = useTransform(scrollY, [0, 300], [0, -100]);

    useEffect(() => {
        setButtonsPosition('bottom');
    }, [setButtonsPosition]);

    const handleTripTypeChange = (newTripType: 'roundtrip' | 'oneway') => {
        setTripType(newTripType);
    };

    // Use content from props or fall back to defaults
    const heroTitle = content?.heroTitle || 'Tìm chuyến bay giá tốt nhất';
    const heroDescription = content?.heroDescription || 'So sánh và đặt vé máy bay giá rẻ từ nhiều hãng hàng không uy tín';
    const roundTripTabText = content?.roundTripTabText || 'Khứ hồi';
    const oneWayTabText = content?.oneWayTabText || 'Một chiều';

    // Default features if not provided
    const defaultFeatures = [
        {
            id: 'feature1',
            title: 'Giá tốt nhất',
            description: 'So sánh giá vé từ nhiều hãng hàng không để tìm giá tốt nhất cho chuyến bay của bạn.',
            iconName: 'Sparkles',
            gradientFrom: 'blue-500',
            gradientTo: 'blue-600'
        },
        {
            id: 'feature2',
            title: 'Đặt vé nhanh chóng',
            description: 'Quy trình đặt vé đơn giản, nhanh chóng giúp bạn tiết kiệm thời gian và công sức.',
            iconName: 'Clock',
            gradientFrom: 'blue-500',
            gradientTo: 'blue-600'
        },
        {
            id: 'feature3',
            title: 'Thanh toán an toàn',
            description: 'Thanh toán an toàn, bảo mật với nhiều phương thức thanh toán khác nhau.',
            iconName: 'CreditCard',
            gradientFrom: 'blue-500',
            gradientTo: 'blue-600'
        }
    ]; const features = content?.features || defaultFeatures;

    // Floating elements data
    const floatingElements = [
        { icon: Cloud, delay: 0, x: 100, y: 100, size: 'w-8 h-8' },
        { icon: Plane, delay: 1, x: 300, y: 150, size: 'w-6 h-6' },
        { icon: Star, delay: 2, x: 500, y: 80, size: 'w-4 h-4' },
        { icon: Heart, delay: 0.5, x: 700, y: 120, size: 'w-5 h-5' },
        { icon: MapPin, delay: 1.5, x: 200, y: 200, size: 'w-6 h-6' },
        { icon: Sparkles, delay: 2.5, x: 600, y: 50, size: 'w-5 h-5' },
    ];

    // Generate tab button class based on active state
    const getTabClass = (type: 'roundtrip' | 'oneway') => {
        return `cursor-pointer relative py-1.5 sm:py-2 px-2 sm:px-4 md:px-5 font-medium text-[10px] sm:text-xs rounded-xl transition-all duration-200 flex-1 
        ${tripType === type
                ? `bg-blue-600 text-white shadow-md`
                : 'text-gray-600 hover:bg-gray-200 hover:text-blue-600 group'
            }`;
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 10,
            },
        },
    };

    return (<>
        <div className="relative min-h-screen bg-gradient-to-br from-white via-blue-50 to-blue-100 overflow-hidden">
            {/* Animated background gradient */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-400/10 via-blue-300/10 to-blue-200/10"
                animate={{
                    background: [
                        "linear-gradient(45deg, rgba(59, 130, 246, 0.08), rgba(37, 99, 235, 0.05), rgba(59, 130, 246, 0.02))",
                        "linear-gradient(45deg, rgba(37, 99, 235, 0.05), rgba(59, 130, 246, 0.02), rgba(59, 130, 246, 0.08))",
                        "linear-gradient(45deg, rgba(59, 130, 246, 0.02), rgba(59, 130, 246, 0.08), rgba(37, 99, 235, 0.05))",
                    ],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: "reverse",
                }}
            />{/* Floating geometric shapes */}
            <motion.div
                className="absolute top-20 left-10 w-20 h-20 bg-blue-200/30 rounded-full blur-xl"
                animate={{
                    y: [0, -20, 0],
                    x: [0, 10, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute top-40 right-20 w-32 h-32 bg-slate-200/20 rounded-full blur-2xl"
                animate={{
                    y: [0, 30, 0],
                    x: [0, -15, 0],
                    scale: [1, 0.9, 1],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                }}
            />                <motion.div
                className="absolute bottom-40 left-1/4 w-16 h-16 bg-gray-200/40 rounded-full blur-lg"
                animate={{
                    y: [0, -25, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />

            {/* Floating icons */}
            {floatingElements.map((element, index) => (
                <motion.div
                    key={index}
                    className={`absolute ${element.size} text-blue-400/40`}
                    style={{ left: element.x, top: element.y }}
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, -10, 0],
                        opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                        duration: 3 + index * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: element.delay,
                    }}
                >
                    <element.icon />
                </motion.div>
            ))}

            {/* Moving clouds with parallax */}
            <motion.div
                className="absolute inset-0 z-0 overflow-hidden opacity-20"
                style={{ y: y1 }}
            >
                <motion.div
                    className="absolute top-0 w-[200%] h-32 bg-[url('/images/herosection/bottom-cloud.png')] bg-repeat-x opacity-60"
                    animate={{
                        x: [0, -1000],
                    }}
                    transition={{
                        duration: 120,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                />
                <motion.div
                    className="absolute top-20 w-[200%] h-24 bg-[url('/images/herosection/bottom-cloud.png')] bg-repeat-x opacity-40"
                    animate={{
                        x: [0, 1000],
                    }}
                    transition={{
                        duration: 80,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                />
            </motion.div>

            {/* Hero section */}
            <motion.div
                className="relative z-10 pt-8 lg:pt-16 pb-16 px-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="max-w-6xl mx-auto">                        <motion.div
                    variants={itemVariants}
                    className="text-center mb-8"
                >                    <motion.h1
                    className="text-2xl md:text-3xl lg:text-4xl font-semibold text-blue-700 mb-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 100,
                        damping: 10,
                        delay: 0.2,
                    }}
                >
                        {heroTitle}
                    </motion.h1>                    <motion.p
                        className="text-sm md:text-base text-gray-600 max-w-3xl mx-auto mb-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        {heroDescription}
                    </motion.p>
                </motion.div>                    {/* Search form card */}
                    <motion.div
                        variants={itemVariants}
                        className="relative z-30"
                    ><motion.div
                            className="absolute inset-0 bg-gradient-to-r from-blue-400 to-slate-500 rounded-2xl blur opacity-20"
                            animate={{
                                scale: [1, 1.02, 1],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />                        <motion.div
                            className="relative bg-white rounded-xl shadow-xl p-6 mb-12 border border-gray-100"
                            whileHover={{ y: -5 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >{/* Trip type selector */}
                            <motion.div
                                className="flex justify-center mb-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                            >
                                <div className="flex w-full max-w-md bg-gray-100 p-1 rounded-2xl">
                                    {/* Roundtrip Tab */}                                    <button
                                        className={getTabClass('roundtrip')}
                                        onClick={() => handleTripTypeChange('roundtrip')}
                                    >
                                        <div className="flex items-center justify-center">
                                            <ArrowPathRoundedSquareIcon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1.5" />
                                            {roundTripTabText}
                                        </div>
                                        {tripType !== 'roundtrip' && (
                                            <div
                                                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-blue-400 
                                                w-0 group-hover:w-1/3 opacity-0 group-hover:opacity-100 transition-all duration-200"
                                            ></div>
                                        )}
                                    </button>

                                    {/* One-way Tab */}                                    <button
                                        className={getTabClass('oneway')}
                                        onClick={() => handleTripTypeChange('oneway')}
                                    >
                                        <div className="flex items-center justify-center">
                                            <ArrowLongRightIcon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1.5" />
                                            {oneWayTabText}
                                        </div>
                                        {tripType !== 'oneway' && (
                                            <div
                                                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-blue-400 
                                                w-0 group-hover:w-1/3 opacity-0 group-hover:opacity-100 transition-all duration-200"
                                            ></div>
                                        )}
                                    </button>
                                </div>
                            </motion.div>

                            {/* Flight search form */}                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                className="relative z-50"
                            >
                                <FlightSearchFormV2
                                    tripType={tripType}
                                    onTripTypeChange={handleTripTypeChange}
                                    showTripType={false}
                                />
                            </motion.div>
                        </motion.div>
                    </motion.div>                    {/* Feature highlights */}
                    <motion.div
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 relative"
                        style={{ zIndex: 10 }}
                    >
                        {features.map((feature) => {
                            const IconComponent = iconMap[feature.iconName as keyof typeof iconMap] || Sparkles;
                            const gradient = `from-${feature.gradientFrom} to-${feature.gradientTo}`;

                            return (
                                <motion.div
                                    key={feature.id}
                                    variants={itemVariants}
                                    className="relative group h-full"
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                >
                                    <motion.div
                                        className={`absolute inset-0 bg-gradient-to-r ${gradient} rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                                    />

                                    <div className="relative bg-white shadow-lg border border-blue-100 rounded-xl p-6 h-full flex flex-col">
                                        <div className="flex items-center mb-4">
                                            <div className={`p-3 rounded-lg bg-gradient-to-r ${gradient} mr-3`}>
                                                <IconComponent className="h-5 w-5 text-white" />
                                            </div>
                                            <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                                                {feature.title}
                                            </h3>
                                        </div>

                                        <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </motion.div>
        </div>
    </>
    );
};

export default DefaultFlightSearch;
