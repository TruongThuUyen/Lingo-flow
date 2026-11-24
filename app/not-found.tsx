import { ROUTES } from "@/routes";
import Link from "next/link";

const NotFound = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAFC] px-6 text-center">
      <h1 className="text-8xl font-bold tracking-tight text-[#7657E8]">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-semibold text-[#18181B]">
        Page not found
      </h2>

      <p className="mt-3 text-sm text-[#71717A]">
        Sorry, we couldn't find the page you're looking for.
      </p>

      <Link
        href={ROUTES.HOME}
        className="mt-8 rounded-xl bg-[#7657E8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#6545D5]"
      >
        Back to home
      </Link>
    </main>
  );
}

export default NotFound;