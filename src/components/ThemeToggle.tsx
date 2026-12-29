'use client';

import { RiMoonLine, RiSunLine } from '@remixicon/react';

export default function ThemeToggle() {
  const handleClick = () => {
    const isLight = document.documentElement.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  };

  return (
    <button
      className='flex h-8 w-8 cursor-pointer items-center justify-center'
      onClick={handleClick}
    >
      <RiSunLine className='hidden w-5 dark:block' />
      <RiMoonLine className='w-5 dark:hidden' />
      <span className='sr-only'>라이트/다크 모드 전환</span>
    </button>
  );
}
