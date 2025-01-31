'use client';

import { useEffect } from 'react';

export default function PalpitateRedirect() {
  const redirectUrl = 'https://overflowcreatives.com/philippines';

  useEffect(() => {
    // Perform the redirect
    window.location.replace(redirectUrl);
  }, [redirectUrl]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <p>
        Redirecting to{' '}
        <a
          href={redirectUrl}
          className="text-[#FE5900] underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Overflow Creatives
        </a>
        ...
      </p>
    </div>
  );
}
