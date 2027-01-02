import Link from "next/link";
import { newsArticles } from "./newsArticles";

const HomePageNews = () => (
  <section className="px-5 py-12" aria-labelledby="home-news-heading">
    <h2
      id="home-news-heading"
      className="text-center text-[1.75rem] font-bold leading-tight text-[#0b0b0b] md:text-[2.4rem] lg:text-[50.84px]"
    >
      Flashfire often{" "}
      <span className="underline decoration-[#ff5a1f] decoration-[3px] underline-offset-8">
        makes the news
      </span>
    </h2>

    <ul className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-8 md:mt-14 md:gap-x-12 md:gap-y-10">
      {newsArticles.filter((article) => article.logo).map((article) => (
        <li key={article.name}>
          <a
            href={article.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Read about Flashfire on ${article.name}`}
            className="flex items-center rounded-md p-1 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5a1f]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={article.logo} alt={article.name} loading="lazy" className={`w-auto ${article.size}`} />
          </a>
        </li>
      ))}
    </ul>

    <div className="mt-10 flex justify-center md:mt-14">
      <Link
        href="/news"
        className="rounded-full border border-[#ff5a1f] px-8 py-3 text-[15px] font-bold text-[#ff5a1f] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5a1f] md:text-base"
      >
        See all news articles
      </Link>
    </div>
  </section>
);

export default HomePageNews;
