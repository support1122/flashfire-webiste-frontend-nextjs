const PRESS_RELEASE_PATH =
  "/business/press-releases/ein-presswire/965137261/flashfire-assigns-job-seekers-a-human-team-to-apply-for-1200-international-jobs-in-60-days";

// `size` balances the logos optically: wide wordmarks sit lower than compact marks.
const articles = [
  {
    name: "ThePrint",
    logo: "/images/press/theprint.png",
    size: "h-6 md:h-8",
    href: "https://theprint.in/brandit/indians-across-50-countries-are-hiring-human-teams-to-apply-for-full-time-part-time-internship-and-contract-jobs-on-their-behalf/3138120/",
  },
  {
    name: "DNA India",
    logo: "/images/press/dna.svg",
    size: "h-9 md:h-12",
    href: "https://www.dnaindia.com/insights/report-can-i-hire-someone-to-find-me-a-job-what-you-can-legally-pay-for-3226162",
  },
  {
    name: "AP News",
    logo: "/images/press/ap.svg",
    size: "h-10 md:h-12",
    href: "https://apnews.com/press-release/ein-presswire-newsmatics/press-release-c069724e2cab2f63431b05bd87f2ac35",
  },
  {
    name: "FOX",
    logo: "/images/press/fox.svg",
    size: "h-6 md:h-8",
    href: `https://fox40.com${PRESS_RELEASE_PATH}`,
  },
  {
    name: "ABC",
    logo: "/images/press/abc.svg",
    size: "h-10 md:h-12",
    href: `https://www.abc27.com${PRESS_RELEASE_PATH}`,
  },
  {
    name: "CBS",
    logo: "/images/press/cbs.svg",
    size: "h-6 md:h-8",
    href: `https://www.cbs17.com${PRESS_RELEASE_PATH}`,
  },
  {
    name: "NBC",
    logo: "/images/press/nbc.svg",
    size: "h-7 md:h-9",
    href: `https://www.nbc4i.com${PRESS_RELEASE_PATH}`,
  },
];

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

    <ul className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-8 md:mt-14 md:gap-x-16">
      {articles.map((article) => (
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
  </section>
);

export default HomePageNews;
