const RELEASE_HEADLINE =
  "Flashfire Assigns Job Seekers a Human Team to Apply for 1,200 International Jobs in 60 Days";

const PRESS_RELEASE_PATH =
  "/business/press-releases/ein-presswire/965137261/flashfire-assigns-job-seekers-a-human-team-to-apply-for-1200-international-jobs-in-60-days";

export type NewsArticle = {
  name: string;
  headline: string;
  href: string;
  /** Articles without a logo are listed on /news only, not on the home page. */
  logo?: string;
  /** Balances the logos optically: wide wordmarks sit lower than compact marks. */
  size?: string;
};

export const newsArticles: NewsArticle[] = [
  {
    name: "ThePrint",
    logo: "/images/press/theprint.png",
    size: "h-8 md:h-11",
    headline: "Indians Across 50+ Countries Hire Human Teams for Job Applications",
    href: "https://theprint.in/brandit/indians-across-50-countries-are-hiring-human-teams-to-apply-for-full-time-part-time-internship-and-contract-jobs-on-their-behalf/3138120/",
  },
  {
    name: "DNA India",
    logo: "/images/press/dna.svg",
    size: "h-12 md:h-16",
    headline: "Can I Hire Someone to Find Me a Job? What You Can Legally Pay For",
    href: "https://www.dnaindia.com/insights/report-can-i-hire-someone-to-find-me-a-job-what-you-can-legally-pay-for-3226162",
  },
  {
    name: "AP News",
    logo: "/images/press/ap.svg",
    size: "h-14 md:h-[72px]",
    headline: RELEASE_HEADLINE,
    href: "https://apnews.com/press-release/ein-presswire-newsmatics/press-release-c069724e2cab2f63431b05bd87f2ac35",
  },
  {
    name: "FOX",
    logo: "/images/press/fox.svg",
    size: "h-8 md:h-11",
    headline: RELEASE_HEADLINE,
    href: `https://fox40.com${PRESS_RELEASE_PATH}`,
  },
  {
    name: "ABC",
    logo: "/images/press/abc.svg",
    size: "h-14 md:h-[72px]",
    headline: RELEASE_HEADLINE,
    href: `https://www.abc27.com${PRESS_RELEASE_PATH}`,
  },
  {
    name: "CBS",
    logo: "/images/press/cbs.svg",
    size: "h-8 md:h-11",
    headline: RELEASE_HEADLINE,
    href: `https://www.cbs17.com${PRESS_RELEASE_PATH}`,
  },
  {
    name: "NBC",
    logo: "/images/press/nbc.svg",
    size: "h-10 md:h-[52px]",
    headline: RELEASE_HEADLINE,
    href: `https://www.nbc4i.com${PRESS_RELEASE_PATH}`,
  },
  {
    name: "EIN Presswire",
    headline: RELEASE_HEADLINE,
    href: "https://www.einpresswire.com/article/965137261/flashfire-assigns-job-seekers-a-human-team-to-apply-for-1-200-international-jobs-in-60-days",
  },
];
