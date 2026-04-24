// Интерфейс для searchParams (совместим с Next.js 14 и 15)
interface PageProps {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

export default async function HomePage({ searchParams }: PageProps) {
  // Безопасное получение параметров
  const params = searchParams ? await searchParams : {};
  const q = params?.q;
  const query = q ? (Array.isArray(q) ? q[0] : q) : "Next.js";

  // Запрос к Wikipedia API
  const res = await fetch(
    `https://ru.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*`,
    { cache: "no-store" } // SSR: данные запрашиваются при каждом запросе
  );

  if (!res.ok) throw new Error("Не удалось загрузить данные из Wikipedia");

  const data = await res.json();
  const articles = data.query?.search || [];

  return (
    <div className="grid gap-6">
      {/* 🔍 Форма поиска */}
      <form action="/" method="GET" className="flex gap-3">
        <input
          name="q"
          defaultValue={query}
          placeholder="Введите запрос для поиска в Wikipedia..."
          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-400"
        />
        <button
          type="submit"
          className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-sm"
        >
          Найти
        </button>
      </form>

      {/* 📊 Инфо-блок */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <p className="text-sm text-blue-700">
          🔍 Результаты поиска по запросу: <strong>{query}</strong>
        </p>
        <p className="text-xs text-blue-600 mt-1">
          Данные загружаются и рендерятся на сервере (SSR)
        </p>
      </div>

      {/* 📄 Список статей */}
      {articles.length === 0 ? (
        <p className="text-gray-600 py-4">Ничего не найдено. Попробуйте другой запрос.</p>
      ) : (
        <div className="grid gap-4">
          {articles.map((article: { pageid: number; title: string; snippet: string; timestamp: string }) => {
            const wikiUrl = `https://ru.wikipedia.org/wiki/${encodeURIComponent(article.title.replace(/ /g, "_"))}`;
            
            return (
              <article key={article.pageid} className="bg-white p-5 rounded-lg shadow hover:shadow-md transition border border-gray-100">
                <h2 className="text-xl font-semibold mb-2">
                  <a
                    href={wikiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 hover:text-blue-600 hover:underline transition-colors"
                  >
                    {article.title}
                  </a>
                </h2>
                <p
                  className="text-gray-700 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: `${article.snippet}...` }}
                />
                <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                  <span>Обновлено: {new Date(article.timestamp).toLocaleDateString("ru-RU")}</span>
                  <a
                    href={wikiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700 hover:underline font-medium"
                  >
                    Читать в Wikipedia →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}