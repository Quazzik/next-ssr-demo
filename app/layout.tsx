import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Next.js SSR Demo — Поиск в Wikipedia",
  description: "Пример серверного рендеринга с поиском статей",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-background text-foreground">
        
        <div className="max-w-3xl mx-auto p-6">
          <header className="mb-8 pb-4 border-b border-gray-200">
            
            <h1 className="text-3xl font-bold text-blue-600">📚 Поиск в Wikipedia</h1>
            <p className="text-gray-600 mt-1 text-sm">
              SSR-демо: контент генерируется на сервере при каждом запросе
            </p>
            <nav className="mb-6 flex gap-4 text-sm">
            <Link href="/" className="text-blue-600 hover:underline">🔍 Поиск</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900">ℹ️ О проекте</Link>
            </nav>
          </header>
          <main>{children}</main>
          <footer className="mt-12 pt-4 border-t border-gray-200 text-center text-xs text-gray-500">
            Next.js SSR Demo • Данные из ru.wikipedia.org
          </footer>
        </div>
      </body>
    </html>
  );
}