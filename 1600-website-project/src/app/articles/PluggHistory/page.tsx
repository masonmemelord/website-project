import Link from "next/link";

export default function PluggHistoryPage() {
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
          History of Plugg
        </h1>

        {/* Article Container */}
        <article className="bg-[#1a1a1a] text-white p-8 rounded-xl shadow-xl space-y-6 leading-relaxed">
          <img className="articleimg" src="/images/splur.jpg"></img>
          <p>
            Plugg is a subgenre of trap music that emerged in the early 2010s,
            originating primarily from Atlanta and gaining momentum through
            producers like <strong>MexikoDro</strong> and the collective
            <strong> BeatPluggz</strong>. Known for its cloudy pads, soft 808s,
            and dreamy melodies, Plugg carved out a lane that contrasted the
            darker and heavier trap styles dominating the era. Early Plugg beats
            emphasized bounce and atmosphere, creating a hypnotic sound that
            influenced a generation of underground rappers.
          </p>

          <p>
            A major catalyst for the genre’s growth was SoundCloud, where young
            artists and producers experimented freely with the sound. Rappers like
            <strong> Playboi Carti</strong>, <strong>Young Nudy</strong>, and
            <strong> Kodie Shane</strong> frequently used Plugg-influenced beats,
            bringing the style into more mainstream visibility. Producers such as
            <strong> StoopidXool</strong>, <strong>SenseiATL</strong>, and
            <strong> PoloBoyShawty</strong> pushed the sonics forward, refining
            the airy textures and rhythmic swing that define the genre.
          </p>

          <p>
            By the late 2010s, Plugg evolved further into “PluggnB,” mixing R&B-like
            cadences with melodic trap vocals. Artists such as <strong>
              Autumn!</strong>, <strong>Summrs</strong>, and <strong>Ka$hdami</strong>
            helped popularize this wave, layering emotional delivery over warm,
            ambient production. This hybrid sound attracted millions of listeners
            on YouTube, SoundCloud, and TikTok, solidifying Plugg as a highly
            adaptable style.
          </p>

          <p>
            Today, Plugg continues to evolve, inspiring new producers and artists
            around the world. Its legacy is built on innovation, community, and
            accessibility—anyone with a laptop could join the movement and shape
            the sound. If you want to explore the sound firsthand, check out
            foundational tracks like{" "}
            <a
              href="https://www.youtube.com/watch?v=Ysdf6F_8Nyk"
              className="text-blue-400 underline"
              target="_blank"
            >
              Thouxanban Fauni – Wish the Worst (Prod. Chinatown)”
            </a>
            ,{" "}
            <a
              href="https://youtu.be/3XOETXVL424?si=AlkJ6kbLm9zoGGu1"
              className="text-blue-400 underline"
              target="_blank"
            >
              Playboi Carti – “Broke Boi (Prod. Mexikodro)”
            </a>
            , and{" "}
            <a
              href="https://youtu.be/Gab2bExFaRs?si=heZv2hmKVOkRY41S"
              className="text-blue-400 underline"
              target="_blank"
            >
              Summrs – “Just Cant (Prod. Twinuzis)”
            </a>
            .
          </p>
        </article>
      </div>
    </div>
  );
}
