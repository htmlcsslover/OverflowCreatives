'use client';

import { useEffect } from 'react';

export default function DashCoffeeRedirect() {
  const redirectUrl = 'https://app.clickup.com/9016681542/v/db/8cpz926-1616';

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
          ClickUp
        </a>
        ...
      </p>
    </div>
  );
}
