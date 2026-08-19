import Link from "next/link";
import { PS1 } from "@/components/prompt";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-[88ch] flex-col justify-center px-5 sm:px-8">
      <p aria-hidden="true">
        <PS1 />
        <span className="text-term-amber">cat ./this-page</span>
      </p>
      <h1 className="mt-1">
        <span className="text-term-red">cat: </span>
        ./this-page: No such file or directory
      </h1>
      <p className="mt-6">
        <PS1 />
        <Link
          href="/"
          className="text-term-blue underline decoration-dotted hover:text-term-blue-bright hover:decoration-solid"
        >
          cd ~
        </Link>
      </p>
    </main>
  );
}
