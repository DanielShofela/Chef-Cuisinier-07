
import React from 'react';

interface GalleryItemProps {
  src: string;
  alt: string;
  title: string;
}

const GalleryItem: React.FC<GalleryItemProps> = ({ src, alt, title }) => {
  return (
    <div className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer transform hover:-translate-y-2 transition-transform duration-300">
      <img src={src} alt={alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="text-2xl font-semibold text-white tracking-wide">{title}</h3>
      </div>
      <div className="steam-effect absolute inset-0"></div>
    </div>
  );
};

export default GalleryItem;
