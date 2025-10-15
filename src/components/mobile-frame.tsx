'use client';

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import React from 'react';

export default function MobileFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  if (!isHomePage) {
    return <>{children}</>;
  }

  return (
    <div className="bg-gray-200 dark:bg-gray-800 flex items-center justify-center p-4 min-h-screen">
      <div className="relative mx-auto border-gray-800 dark:border-gray-900 bg-gray-800 dark:bg-gray-900 border-[14px] rounded-[2.5rem] h-[80vh] max-h-[900px] min-h-[600px] w-full max-w-[450px] shadow-xl">
        <div className="w-[148px] h-[18px] bg-gray-800 dark:bg-gray-900 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
        <div className="h-[46px] w-[3px] bg-gray-800 dark:bg-gray-900 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
        <div className="h-[46px] w-[3px] bg-gray-800 dark:bg-gray-900 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
        <div className="h-[64px] w-[3px] bg-gray-800 dark:bg-gray-900 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
        <div className="rounded-[2rem] overflow-hidden w-full h-full bg-background">
          <div className="w-full h-full overflow-y-auto">
            {React.Children.map(children, (child) =>
              React.cloneElement(child as React.ReactElement<any>, {
                className: cn(
                  (child as React.ReactElement<any>).props.className,
                  'min-h-full' 
                ),
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
