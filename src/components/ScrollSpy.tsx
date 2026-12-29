'use client';

import Link from 'next/link';

import { useScroll } from '@/context/ScrollProvider';
import { sections } from '@/types';
import { cn } from '@/utils/helper';

export default function ScrollSpy() {
  const { activeSection } = useScroll();

  return (
    <nav className='hidden lg:block'>
      <ul className='flex flex-col gap-3'>
        {sections.map((item) => {
          const isActive = activeSection === item;
          return (
            <li key={item}>
              <Link
                href={`#${item}`}
                className={cn(
                  'font-inter flex items-center gap-6 text-sm capitalize',
                  isActive && 'text-foreground font-semibold',
                )}
              >
                <div className='w-8'>
                  <span
                    className={cn(
                      'bg-gray block h-0.5 w-4 transition-all',
                      isActive && 'bg-foreground w-8',
                    )}
                  ></span>
                </div>
                {item}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
