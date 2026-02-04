/**
 * Social Share Buttons Component
 */

import React from 'react';
import { Facebook, Twitter, Linkedin, Mail, MessageCircle } from 'lucide-react';

const ShareButtons = ({ portfolioSlug, title = 'Check out my portfolio!' }) => {
  const url = `${window.location.origin}/portfolio/${portfolioSlug}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
  };

  const ShareButton = ({ platform, icon: Icon, color }) => (
    <a
      href={shareLinks[platform]}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-3 rounded-full ${color} text-white hover:shadow-lg transition-all duration-300 transform hover:scale-110`}
      aria-label={`Share on ${platform}`}
    >
      <Icon size={20} />
    </a>
  );

  return (
    <div className="flex items-center space-x-3">
      <span className="text-sm font-medium text-gray-700">Share:</span>
      <ShareButton platform="facebook" icon={Facebook} color="bg-blue-600 hover:bg-blue-700" />
      <ShareButton platform="twitter" icon={Twitter} color="bg-sky-500 hover:bg-sky-600" />
      <ShareButton platform="linkedin" icon={Linkedin} color="bg-blue-700 hover:bg-blue-800" />
      <ShareButton platform="whatsapp" icon={MessageCircle} color="bg-green-600 hover:bg-green-700" />
      <ShareButton platform="email" icon={Mail} color="bg-gray-600 hover:bg-gray-700" />
    </div>
  );
};

export default ShareButtons;
