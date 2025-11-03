"use client";
// --- 1. Import Suspense ---
import { useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Spinner from "../components/Spinner";
import toast from "react-hot-toast";

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const code = searchParams.get("code");

    if (code) {
      fetch('/api/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ code }),
      })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          toast.success("error, try again")
          router.push('/');
          return;
        }
        localStorage.setItem('spotify_access_token', data.access_token);
        localStorage.setItem('spotify_refresh_token', data.refresh_token);
        router.push('/dashboard');
      })
      .catch(err => {
      toast.success("error, try again")
        router.push('/');
      });
    } else {
      router.push('/');
    }
  }, [searchParams, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-900">
      <Spinner text="Authenticating..." />
    </main>
  );
}

export default function CallbackPage() {
  return (
    <Suspense 
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-zinc-900">
          <Spinner text="Loading..." />
        </main>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}