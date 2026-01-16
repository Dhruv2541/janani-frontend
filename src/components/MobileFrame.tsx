import React, { ReactNode } from 'react';

interface MobileFrameProps {
  children: ReactNode;
  showStatusBar?: boolean;
  statusBarTime?: string;
}

const MobileFrame = ({ children, showStatusBar = true, statusBarTime = "9:41" }: MobileFrameProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-janani-teal/20 to-janani-mint p-4">
      <div className="w-full max-w-[390px] min-h-[844px] bg-background rounded-[3rem] shadow-2xl overflow-hidden relative border-8 border-foreground/10">
        {showStatusBar && (
          <div className="absolute top-0 left-0 right-0 z-50 px-6 py-2 flex justify-between items-center text-foreground text-sm font-medium">
            <span>{statusBarTime}</span>
            <div className="w-32 h-7 bg-foreground/90 rounded-full absolute left-1/2 -translate-x-1/2 top-2" />
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3C7.46 3 3.34 4.78.29 7.67c-.18.18-.29.43-.29.71 0 .28.11.53.29.71l2.48 2.48c.18.18.43.29.71.29.27 0 .52-.11.7-.28.79-.74 1.69-1.36 2.66-1.85.33-.16.56-.5.56-.9v-3.1c1.45-.48 3-.73 4.6-.73s3.15.25 4.6.73v3.1c0 .4.23.74.56.9.98.49 1.87 1.12 2.66 1.85.18.18.43.28.7.28.28 0 .53-.11.71-.29l2.48-2.48c.18-.18.29-.43.29-.71 0-.28-.11-.53-.29-.71C20.66 4.78 16.54 3 12 3z"/>
              </svg>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2 22h20V2z"/>
              </svg>
              <svg className="w-6 h-3" fill="currentColor" viewBox="0 0 24 12">
                <rect x="0" y="0" width="22" height="12" rx="2" stroke="currentColor" strokeWidth="1" fill="none"/>
                <rect x="2" y="2" width="18" height="8" rx="1" fill="currentColor"/>
                <rect x="22" y="3" width="2" height="6" rx="1" fill="currentColor"/>
              </svg>
            </div>
          </div>
        )}
        <div className="h-full overflow-y-auto">
          {children}
        </div>
        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground/30 rounded-full" />
      </div>
    </div>
  );
};

export default MobileFrame;
