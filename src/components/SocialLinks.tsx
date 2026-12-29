import { siX, siGithub, siLinkedin, siPeerlist } from 'simple-icons';
import React from 'react';

const brands = new Map([siX, siGithub, siLinkedin, siPeerlist].map(icon => [icon.title, icon]));

export const SocialIcon: React.FC<{ name: string }> = ({ name }) => {
  const brand = brands.get(name);
  if (brand) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={brand.path} />
      </svg>
    );
  }
  return <span className="text-xs font-bold">{name.slice(0, 2)}</span>;
};
