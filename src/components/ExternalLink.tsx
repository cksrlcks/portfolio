'use client';

import { RiGithubFill, RiLink } from '@remixicon/react';

interface ExternalLink {
  href?: string;
  label: string;
  type?: 'link' | 'github';
}

export default function ExternalLink({
  href = '#',
  type = 'link',
  label,
}: ExternalLink) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className='font-inter text-foreground inline-flex items-center gap-2 text-sm font-semibold hover:underline'
      onClick={(e) => e.stopPropagation()}
    >
      {type === 'link' ? <RiLink size={14} /> : <RiGithubFill size={14} />}
      {label}
    </a>
  );
}
