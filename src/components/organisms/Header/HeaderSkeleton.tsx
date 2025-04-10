// Header Skeleton component to show during loading
const HeaderSkeleton = () => {
    return (
        <header className="fixed w-full top-0 z-50 bg-gray-900 shadow-lg animate-pulse">
            <div className="container mx-auto px-3 sm:px-4 lg:px-6">
                <div className="flex justify-between items-center h-16 md:h-20">
                    {/* Mobile menu button skeleton */}
                    <div className="flex items-center lg:hidden">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-gray-800"></div>
                    </div>

                    {/* Logo skeleton */}
                    <div className="flex-shrink-0 lg:ml-0 absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
                        <div className="h-8 w-32 sm:h-10 sm:w-40 bg-gray-800 rounded"></div>
                    </div>

                    {/* Desktop Navigation skeleton */}
                    <div className="hidden lg:flex flex-grow justify-center">
                        <div className="flex space-x-4">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="h-8 w-20 bg-gray-800 rounded-md"></div>
                            ))}
                        </div>
                    </div>

                    {/* Search button skeleton */}
                    <div className="flex items-center flex-shrink-0">
                        <div className="w-9 h-9 rounded-md bg-gray-800"></div>
                    </div>
                </div>
            </div>
        </header>
    );
};


export default HeaderSkeleton;