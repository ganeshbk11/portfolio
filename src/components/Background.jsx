import { useEffect, useState } from 'react';
import { SITE_META } from '../data/content';

export default function Background() {
  const [hasVideo, setHasVideo] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkVideo() {
      try {
        const res = await fetch(SITE_META.backgroundVideoSrc, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.startsWith('video/')) {
          setHasVideo(true);
        }
      } catch {
        if (active) {
          setHasVideo(false);
        }
      }
    }

    checkVideo();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-sky-200 via-sky-100 to-indigo-100"
    >
      {hasVideo && (
        <video
          src={SITE_META.backgroundVideoSrc}
          muted
          autoPlay
          loop
          playsInline
          onError={() => setHasVideo(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-white/35" />
    </div>
  );
}
