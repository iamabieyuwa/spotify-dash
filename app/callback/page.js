"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState(null);

  useEffect(() => {
    const code = searchParams.get("code");
    
    // 1. Let's see if we even got a code
    console.log("CALLBACK PAGE: Code from URL:", code);

    if (code) {
      // 2. We're about to fetch the token
      console.log("CALLBACK PAGE: Fetching token from /api/token");

      fetch('/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ code }),
      })
      .then(res => {
        // 3. Let's see the raw response
        console.log("CALLBACK PAGE: Raw response from /api/token:", res);
        if (!res.ok) {
           console.error("CALLBACK PAGE: /api/token request failed!");
        }
        return res.json();
      })
      .then(data => {
        // 4. THIS IS THE MOST IMPORTANT LOG
        // Let's see what data our server actually sent back
        console.log("CALLBACK PAGE: Data from server:", data);

        // 5. Check if the server sent an error
        if (data.error) {
          console.error("CALLBACK PAGE: Error from server:", data.error_description || data.error);
          return; // Stop if there's an error
        }

        // 6. If we got here, we should have a token. Let's save it.
        console.log("CALLBACK PAGE: Saving tokens to localStorage...");
        localStorage.setItem('spotify_access_token', data.access_token);
        localStorage.setItem('spotify_refresh_token', data.refresh_token);

        // 7. Now, we redirect.
        console.log("CALLBACK PAGE: Redirecting to /dashboard");
        router.push('/dashboard');
      })
      .catch(err => {
        // 8. This catches if the fetch itself blows up
        console.error("CALLBACK PAGE: Fetch failed completely:", err);
      });
    }
  }, [searchParams, router]);

  if (error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-red-600">Error: {error}</p>
        <button
          onClick={() => router.replace("/")}
          className="text-blue-600 underline"
        >
          Back to home
        </button>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center">
      <p>Loading…</p>
    </main>
  );
}

export default function Callback() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center">
          <p>Loading…</p>
        </main>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}