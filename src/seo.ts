export const SITE_URL = "https://www.xeltontechnologies.com.ng";

export interface PageSeo {
  /** Route path; also used to build the canonical URL. */
  path: string;
  /** File the page is prerendered to, relative to the build output. */
  file: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export const pages = {
  home: {
    path: "/",
    file: "index.html",
    title: "Software Development Company in Lagos, Nigeria | Xelton",
    description:
      "Xelton Technologies builds custom software, websites, mobile apps and ERP systems for businesses in Lagos and across Nigeria. Tell us about your project.",
  },
  about: {
    path: "/about",
    file: "about.html",
    title: "About Us | Xelton Technologies",
    description:
      "Meet Xelton Technologies, a Lagos-based team building custom software, web, mobile and ERP solutions around your business goals.",
  },
  contact: {
    path: "/contact",
    file: "contact.html",
    title: "Contact Us | Xelton Technologies, Lekki, Lagos",
    description:
      "Talk to Xelton Technologies about your software project. Call +234 806 725 3462, email sales@xeltontechnologies.com.ng or visit us in Lekki, Lagos.",
  },
  privacy: {
    path: "/privacy",
    file: "privacy.html",
    title: "Privacy Policy | Xelton Technologies",
    description:
      "How Xelton Technologies collects, uses, shares and protects your personal information, and the choices you have.",
  },
  notFound: {
    path: "/404",
    file: "404.html",
    title: "Page Not Found | Xelton Technologies",
    description: "The page you are looking for does not exist or has moved.",
    noindex: true,
  },
} satisfies Record<string, PageSeo>;

export const canonicalUrl = (page: PageSeo) => SITE_URL + page.path;
export const robotsContent = (page: PageSeo) =>
  page.noindex ? "noindex" : "index, follow, max-image-preview:large";
