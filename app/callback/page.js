"use client";
import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Spinner from "../components/Spinner";
import toast from "react-hot-toast";

export default function Callback() {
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
          toast.error("An error occured, try again")
          router.push('/');
          return;
        }
        localStorage.setItem('spotify_access_token', data.access_token);
        localStorage.setItem('spotify_refresh_token', data.refresh_token);
        router.push('/dashboard');
        toast.success("Logged in successfully")
      })
      .catch(err => {
        toast.error("An error occured, try again")
        router.push('/');
      });
    }
  }, [searchParams, router]);
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-900">
      <Spinner text="Authenticating..." />
    </main>
  );
}