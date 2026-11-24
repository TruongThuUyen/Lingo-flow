'use client';

import { ArrowSync24Regular, Home12Filled, Triangle12Filled } from '@fluentui/react-icons';
import Link from 'next/link';
import { useEffect } from 'react';

const Error = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAFAFC] px-6">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-50">
          <Triangle12Filled className="h-10 w-10 text-red-500" strokeWidth={1.7} />
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-red-500">
          Unexpected Error
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-[#18181B]">
          Something went wrong!
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-[#71717A]">
          We're sorry, but something unexpected happened.
          Please try again in a moment.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7657E8] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#6545D5] active:scale-[0.98]"
          >
            <ArrowSync24Regular className="h-4 w-4" />
            Try again
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E4E4E7] bg-white px-6 py-3 text-sm font-semibold text-[#18181B] transition hover:bg-[#F4F4F5]"
          >
            <Home12Filled className="h-4 w-4" />
            Back to home
          </Link>
        </div>

        {error.digest && (
          <p className="mt-10 text-xs text-[#A1A1AA]">
            Error reference: {error.digest}
          </p>
        )}
      </div>
    </main>
  );
};

export default Error;