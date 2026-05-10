import { useState } from 'react';
import html2canvas from 'html2canvas';

export const useShare = () => {
  const [isSharing, setIsSharing] = useState(false);
  const [shareImage, setShareImage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentFileName, setCurrentFileName] = useState('');
  const [currentShareText, setCurrentShareText] = useState('');

  const handleShare = async (cardRef, filename = 'pathemari-share', shareText = '') => {
    if (!cardRef.current) return;

    setIsSharing(true);
    setCurrentFileName(filename);
    setCurrentShareText(shareText);
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 1,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
        width: 1080,
        height: 1080,
        windowWidth: 1080,
        windowHeight: 1080,
      });

      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      setShareImage(dataUrl);
      setShowModal(true);
    } catch (err) {
      console.error('Generation failed:', err);
    } finally {
      setIsSharing(false);
    }
  };

  const performNativeShare = async () => {
    if (!shareImage) return;
    try {
      const response = await fetch(shareImage);
      const blob = await response.blob();
      const file = new File([blob], `${currentFileName}.jpg`, { type: 'image/jpeg' });

      const shareData = {
        files: [file],
        title: 'Pathemari',
        text: currentShareText
      };

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share(shareData);
      } else {
        downloadImage();
      }
    } catch (error) {
      if (error.name !== 'AbortError') downloadImage();
    }
  };

  const downloadImage = () => {
    if (!shareImage) return;
    const link = document.createElement('a');
    link.download = `${currentFileName}.jpg`;
    link.href = shareImage;
    link.click();
  };

  return {
    handleShare,
    isSharing,
    showModal,
    setShowModal,
    shareImage,
    performNativeShare,
    downloadImage,
  };
};
