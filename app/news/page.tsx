import { Metadata } from "next";
import Navbar from "@/src/components/navbar/navbar";
import Footer from "@/src/components/footer/footer";
import { newsArticles } from "@/src/components/homePageNews/newsArticles";

const title = "Flashfire in the News | Flashfire";
const description = "Read the articles and press releases about Flashfire and our human-led job application teams.";
const url = "https://www.flashfirejobs.com/news";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" },
};

export default function NewsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#fffefd] px-5 py-12 md:py-20"
        style={{ fontFamily: '"Satoshi", var(--font-space-grotesk), sans-serif' }}
      >
        <h1 className="text-center text-[1.75rem] font-bold leading-tight text-[#0b0b0b] md:text-[2.4rem] lg:text-[50.84px]">
          Flashfire in the <span className="text-[#ff5a1f]">news</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] text-[#4a4a4a] md:text-xl">{description}</p>

        <ul className="mx-auto mt-10 grid max-w-5xl gap-5 md:mt-14 md:grid-cols-2">
          {newsArticles.map((article) => (
            <li key={article.name}>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col gap-5 rounded-2xl border border-[#f3eeea] bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5a1f]"
              >
                <span className="flex h-12 items-center">
                  {article.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={article.logo} alt={article.name} className={`w-auto ${article.logo.endsWith("/ap.svg") || article.logo.endsWith("/abc.svg") ? "h-12" : "h-8"}`} />
                  ) : (
                    <span className="text-2xl font-bold text-[#0b0b0b]">{article.name}</span>
                  )}
                </span>
                <h2 className="text-lg font-bold leading-snug text-[#0b0b0b]">{article.headline}</h2>
                <span className="mt-auto text-[15px] font-bold text-[#ff5a1f]">Read on {article.name} &rarr;</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
