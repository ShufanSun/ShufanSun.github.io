import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';

// Click-to-enlarge overlay for a single image, reusing the gallery's lightbox
// styles (.expanded-image-overlay / .expanded-image / .lightbox-*). Click the
// backdrop or the × — or press Escape — to close.
const ImageLightbox = ({ src, alt, onClose }) => {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // lock scroll while open
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="expanded-image-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <button className="lightbox-close" onClick={onClose} aria-label="Close">
        &times;
      </button>
      <motion.div
        className="expanded-image"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        <img src={src} alt={alt} className="lightbox-img" />
      </motion.div>
    </motion.div>,
    document.body
  );
};

export default ImageLightbox;
