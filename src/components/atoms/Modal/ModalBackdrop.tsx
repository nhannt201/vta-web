import React from 'react';
import { motion } from 'framer-motion';

interface ModalBackdropProps {
  onClose?: () => void | undefined;
  blur?: boolean;
  opacity?: number;
  zIndex?: number;
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const ModalBackdrop: React.FC<ModalBackdropProps> = ({
  onClose,
  blur = true,
  opacity = 0.5,
  zIndex = 50,
}) => {
  return (
    <motion.div
      className={`fixed inset-0 bg-black ${blur ? 'backdrop-blur-sm' : ''
        }`}
      style={{ backgroundColor: `rgba(0, 0, 0, ${opacity})`, zIndex }}
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.2 }}
      onClick={() => {
        if (onClose) onClose();
      }}
    />
  );
};

export default ModalBackdrop;
