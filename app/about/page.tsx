import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="prose">
      <h2 className="text-2xl font-bold mb-4">О демо</h2>
      <p>Это приложение показывает работу SSR в Next.js.</p>
      <p>Попробуйте вернуться на <Link href="/" className="text-blue-600 underline">поиск</Link> — переход будет мгновенным.</p>
    </div>
  );
}