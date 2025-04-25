// 'use client';

// import React, { useState } from 'react';
// import { Editor } from '@tiptap/react';
// import { VideoIcon } from 'lucide-react';
// import MediaSelector from './MediaSelector';
// import Button from '@/components/atoms/Button';
// import CenterModal from '@/components/atoms/Modal/CenterModal';
// import { MediaFile } from '@/types/media';

// // Define allowed alignment values as a type
// type MediaAlignment = 'center' | 'left' | 'right';

// interface VideoToolbarProps {
//     editor: Editor;
//     editMode?: boolean;
//     editVideoData?: {
//         src?: string;
//         width?: number;
//         height?: number;
//         mediaId?: number;
//         pos?: number;
//         caption?: string;
//         alt?: string;
//         alignment?: MediaAlignment;
//         isFigure?: boolean;
//     } | null;
// }

// // Define the interface for video metadata
// interface VideoMetadata {
//     id: number;
//     width?: number;
//     height?: number;
//     caption?: string;
//     alignment?: MediaAlignment;
//     alt?: string;
//     name?: string;
// }

// const VideoToolbar: React.FC<VideoToolbarProps> = ({
//     editor,
//     editMode = false,
//     editVideoData = null
// }) => {
//     const [showMediaSelector, setShowMediaSelector] = useState<boolean>(false);

//     // Check if a video or media video is selected or active
//     const isVideoActive = () => {
//         return (
//             editor.isActive('video') ||
//             editor.isActive('mediaVideo') ||
//             editor.isActive({ 'data-media-type': 'video' })
//         );
//     };

//     const handleVideoSelect = (videoUrl: string, metadata: MediaFile) => {
//         if (editMode && editVideoData?.pos !== undefined) {
//             editor.chain().focus().setNodeSelection(editVideoData.pos).run();

//             // Use the mediaVideo extension
//             editor.chain().focus().deleteSelection().setMediaVideo({
//                 src: videoUrl,
//                 width: metadata.width || 640,
//                 height: metadata.height || 360,
//                 mediaId: metadata.id,
//                 caption: metadata.caption || '',
//                 alignment: (metadata.alignment as MediaAlignment) || 'center',
//                 alt: metadata.alternativeText || metadata.name
//             }).run();
//         } else {
//             // Insert a new mediaVideo
//             editor.chain().focus().setMediaVideo({
//                 src: videoUrl,
//                 width: metadata.width || 640,
//                 height: metadata.height || 360,
//                 mediaId: metadata.id,
//                 caption: metadata.caption || '',
//                 alignment: (metadata.alignment as MediaAlignment) || 'center',
//                 alt: metadata.alternativeText || metadata.name
//             }).run();
//         }

//         setShowMediaSelector(false);
//     };

//     return (
//         <>            <Button
//             variant="text"
//             size="small"
//             className={`p-1 rounded flex items-center justify-center bg-transparent text-slate-500 cursor-pointer hover:bg-slate-100 ${isVideoActive() ? 'bg-sky-100 text-sky-600' : ''}`}
//             onClick={() => setShowMediaSelector(true)}
//         >
//             <span className="flex items-center">
//                 <VideoIcon size={18} />
//                 <span className="sr-only">{editMode ? "Thay đổi video" : "Chèn video"}</span>
//             </span>
//         </Button>

//             {/* Use CenterModal for media selection */}
//             <CenterModal
//                 isOpen={showMediaSelector}
//                 onClose={() => setShowMediaSelector(false)}
//                 title={editMode ? "Thay đổi video" : "Chèn video"}
//                 width="large"
//                 contentClassName="max-h-[90vh]"
//             >
//                 <MediaSelector
//                     onSelect={handleVideoSelect}
//                     onClose={() => setShowMediaSelector(false)}
//                     mediaType="video"
//                     isOpen={showMediaSelector}
//                     editMode={editMode}
//                     initialMediaId={editVideoData?.mediaId}
//                     initialCaption={editVideoData?.caption}
//                     initialAltText={editVideoData?.alt}
//                     initialAlignment={editVideoData?.alignment}
//                 />
//             </CenterModal>
//         </>
//     );
// };

// export default VideoToolbar;
