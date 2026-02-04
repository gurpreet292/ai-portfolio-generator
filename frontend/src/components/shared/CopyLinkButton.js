/**
 * Copy Portfolio Link Button
 */

import React, { useState } from 'react';
import { Link2, Check } from 'lucide-react';
import { toast } from 'react-toastify';

const CopyLinkButton = ({ portfolioSlug }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    const url = `${window.location.origin}/portfolio/${portfolioSlug}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      toast.success('Portfolio link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={copyToClipboard}
      className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
    >
      {copied ? <Check size={18} /> : <Link2 size={18} />}
      <span>{copied ? 'Copied!' : 'Copy Link'}</span>
    </button>
  );
};

export default CopyLinkButton;
