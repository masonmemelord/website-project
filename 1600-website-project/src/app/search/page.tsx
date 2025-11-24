"use client";

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q?.toLowerCase() || "";

  // --- Step 3: Your dataset (replace with your own data later) ---
  const articles = [
    { title: "Rap History", slug: "rap-history" },
    { title: "Jazz Essentials", slug: "jazz-essentials" },
    { title: "Boom Bap Classics", slug: "boom-bap-classics" },
    { title: "The Rise of Trap", slug: "trap-rise" },
    { title: "Funk Revival", slug: "funk-revival" },
  ];

  // --- Filtering logic ---
  const results = articles.filter((article) =>
    article.title.toLowerCase().includes(query)
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Search Results</h1>

      {/* Show what the user searched */}
      {query ? (
        <p>
          You searched for: <strong>{query}</strong>
        </p>
      ) : (
        <p>No search query entered.</p>
      )}

      <hr style={{ margin: "20px 0" }} />

      {/* Display results */}
      {results.length > 0 ? (
        <div>
          {results.map((article) => (
            <div key={article.slug} style={{ marginBottom: "15px" }}>
              <a
                href={`/news/${article.slug}`}
                style={{ fontSize: "20px", color: "blue" }}
              >
                {article.title}
              </a>
            </div>
          ))}
        </div>
      ) : (
        query && <p>No results found.</p>
      )}
    </div>
  );
}

