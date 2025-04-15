import { ArchiveBoxXMarkIcon } from '@heroicons/react/24/outline';

function EmptyFlightResults({ onClick }: { onClick: () => void }) {
    return (
        <div className="bg-white rounded-xl p-8 text-center shadow-md">
            <div className="max-w-md mx-auto">
                <ArchiveBoxXMarkIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Không tìm thấy chuyến bay phù hợp
                </h3>
                <p className="text-gray-500 mb-6">
                    Không có chuyến bay nào phù hợp với tiêu chí tìm kiếm của
                    bạn. Vui lòng thử lại với các tiêu chí khác.
                </p>
                <button
                    onClick={onClick}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Xóa bộ lọc
                </button>
            </div>
        </div>
    )
};


export default EmptyFlightResults