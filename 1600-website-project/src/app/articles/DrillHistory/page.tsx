import Link from "next/link";

export default function DrillHistoryPage() {
  return (
    <div>
      <div className="navbar">
        <Link href="/">Home</Link>
        <Link href="/news">News</Link>
        <Link href="/sign-in">Sign In</Link>
        <Link href="/contact-us">Contact Us</Link>
        <audio controls className="">
          <source src="/music/funk.mp3" type="audio/mpeg" />
        </audio>
        <div style={{ marginLeft: "auto", marginTop: "-10px" }}>
          <form
            action="/search"
            method="get"
            style={{ display: "inline-flex", alignItems: "center" }}
          >
            <label htmlFor="search-input" className="visually-hidden"></label>

            <input
              type="search"
              id="search-input"
              name="q"
              placeholder="Search..."
              style={{ marginRight: "8px" }}
            />
          </form>
        </div>
      </div>
      <div className="min-h-screen px-6 py-12 max-w-3xl mx-auto">

        {/* Page Title */}
        <h1 className="text-4xl font-bold mb-6 text-foreground text-shadow">
          History of Drill Music
        </h1>

        {/* Article Container */}
        <article className="bg-[#1a1a1a] text-white p-8 rounded-xl shadow-xl space-y-6 leading-relaxed">
          <img className="articleimg" src="/images/drill.jpg"></img>

          <p>
            Drill music is a subgenre of hip-hop that originated in the early 2010s in Chicago,
            characterized by its dark, gritty beats, heavy 808s, and aggressive lyrical content.
            It quickly gained traction through local artists like <strong>Chief Keef</strong>, 
            <strong>Lil Durk</strong>, and <strong>Fredo Santana</strong>, reflecting the realities of
            urban life in Chicago’s South Side. The genre emphasizes stark storytelling over
            minimal, ominous production.
          </p>

          <p>
            Drill’s influence spread internationally, inspiring the UK Drill scene in London and
            other regions. UK artists like <strong>Headie One</strong>, <strong>SL</strong>, and
            <strong>Abra Cadabra</strong> adapted the style with faster tempos, sliding hi-hats, 
            and grime-influenced flows. Meanwhile, drill scenes emerged in other US cities like
            <strong> Atlanta</strong>, <strong>Philadelphia</strong>, <strong>New York</strong>, and
            <strong>Detroit</strong>, each bringing unique local sounds and styles to the genre.
          </p>

          <p>
            The genre’s rise was closely tied to platforms like YouTube, SoundCloud, and social
            media, where viral videos and drill challenges helped songs gain popularity quickly.
            Producers such as <strong>Young Chop</strong> in Chicago and <strong>808Melo</strong> in
            the UK became foundational to the sound, crafting hard-hitting beats that defined
            the energy of drill tracks.
          </p>

          <p>
            Today, drill music continues to evolve globally, influencing mainstream hip-hop and
            trap. Artists like <strong>Pop Smoke</strong> brought Brooklyn drill to international
            audiences, while UK and US scenes continue to innovate. To explore foundational
            drill tracks, check out{" "}
            <a
              href="https://www.youtube.com/watch?v=2WcRXJ4piHg"
              className="text-blue-400 underline"
              target="_blank"
            >
              Chief Keef – “I Don’t Like”
            </a>
            ,{" "}
            <a
              href="https://www.youtube.com/watch?v=oorVWW9ywG0"
              className="text-blue-400 underline"
              target="_blank"
            >
              Pop Smoke – “Dior”
            </a>
            , and{" "}
            <a
              href="https://www.youtube.com/watch?v=GbUQG-qgdtg"
              className="text-blue-400 underline"
              target="_blank"
            >
              Headie One – “Both”
            </a>
            .
          </p>
        </article>
      </div>
    </div>
  );
}
