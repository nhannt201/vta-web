import React from 'react';

const ExploreStaysSkeleton: React.FC = () => {
    // Create an array of 4 items to match the original grid
    const skeletonItems = Array(4).fill(null);

    return (
        <section className="py-12 mt-6">
            <div className="mb-8">
                {/* Skeleton for the title */}
                <div className="h-8 w-64 bg-gray-200 rounded-md animate-pulse mb-2"></div>
                {/* Skeleton for the subtitle */}
                <div className="h-5 w-80 bg-gray-200 rounded-md animate-pulse"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {skeletonItems.map((_, index) => (
                    <div
                        key={index}
                        className="block relative rounded-xl overflow-hidden shadow-md"
                    >
                        <div className="relative h-48 bg-gray-200 animate-pulse">
                            {/* Placeholder for the image */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 opacity-50"></div>

                            <div className="absolute inset-0 p-5 flex flex-col justify-between">
                                <div>
                                    {/* Skeleton for card title */}
                                    <div className="h-6 w-24 bg-white/40 rounded-md mb-1"></div>
                                    {/* Skeleton for card description */}
                                    <div className="h-4 w-32 bg-white/40 rounded-md"></div>
                                </div>

                                <div className="flex items-center justify-between">
                                    {/* Skeleton for count text */}
                                    <div className="h-5 w-24 bg-white/40 rounded-md"></div>
                                    {/* Skeleton for arrow icon */}
                                    <div className="h-7 w-7 bg-white/30 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ExploreStaysSkeleton;
