import { useEffect } from 'react';

interface AdSpaceProps {
  className?: string;
  label?: string;
  adClient?: string; // e.g., 'ca-pub-1234567890123456'
  adSlot?: string;   // e.g., '1234567890'
}

export function AdSpace({ className = '', label = 'Advertisement', adClient = 'ca-pub-6346903439590052', adSlot }: AdSpaceProps) {
  useEffect(() => {
    if (adClient && adSlot) {
      try {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.error('AdSense error:', err);
      }
    }
  }, [adClient, adSlot]);

  // Render placeholder if missing AdSense credentials
  if (!adClient || !adSlot) {
    return (
      <div className={`bg-[#0a0014] border-2 border-dashed border-[#330066] flex flex-col items-center justify-center text-neutral-500 rounded-lg p-4 overflow-hidden ${className}`}>
        <span className="text-xs uppercase tracking-widest font-semibold opacity-50 mb-2 text-yellow-400">{label}</span>
        <div className="w-full h-full bg-[#110022] flex flex-col items-center justify-center opacity-50 p-2 text-center text-xs">
           Google AdSense Space<br/>
           <span className="mt-1 opacity-70">Add 'adClient' and 'adSlot' props to activate</span>
        </div>
      </div>
    );
  }

  // Render actual AdSense snippet
  return (
    <div className={`overflow-hidden flex justify-center items-center ${className}`}>
      <ins 
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', height: '100%' }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
