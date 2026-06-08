import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
      <span className="text-7xl animate-float">🍨</span>
      <h1 className="text-4xl font-bold">Oops — empty scoop!</h1>
      <p className="text-ink-soft">The page you're looking for melted away.</p>
      <Link href="/" className="rounded-full bg-rosegold px-8 py-4 font-bold text-white shadow-soft transition-transform hover:scale-105">Back home</Link>
    </div>
  );
}
