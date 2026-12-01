import { articles, getArticleBySlug } from "../data/articles";
import { getProjectImageFiles } from "./projectImages";

const articlesPerPage = 6;

// Deduplikasi slug otomatis sebagai pengaman jika ada slug kembar di data
const uniqueArticles = Array.from(
  new Map(
    (Array.isArray(articles) ? articles : [])
      .filter((article) => article && article.slug)
      .map((article) => [article.slug, article]),
  ).values(),
);

const sortedArticles = [...uniqueArticles].sort((a, b) =>
  (b.dateISO || "").localeCompare(a.dateISO || ""),
);

function articleSummary({ id, slug, title, desc, src, illustration, category, dateISO }) {
  return { id, slug, title, desc, src, illustration, category, dateISO };
}

function attachThumbnailSrcSet(list, variants) {
  return list.map((item) => {
    if (!item.src) {
      return { ...item, thumbnailSrcSet: "" };
    }

    // Strip semua ekstensi gambar umum sebelum menambahkan ukuran varian .webp
    const imageBase = item.src.replace(/\.(webp|jpeg|jpg|png)$/i, "");
    const thumbnailSrcSet = [320, 640]
      .flatMap((size) => {
        const src = `${imageBase}-${size}.webp`;
        const width = variants[src.split("/").pop()];
        return width ? [`${src} ${width}w`] : [];
      })
      .join(", ");

    return { ...item, thumbnailSrcSet };
  });
}

export function blogPagePath(page) {
  return page === 1 ? "/blog" : `/blog/halaman/${page}`;
}

export const blogPageNumbers = Array.from(
  { length: Math.max(1, Math.ceil(sortedArticles.length / articlesPerPage)) },
  (_, index) => index + 1,
);

export async function getBlogListing(page) {
  const safePage = Number.isFinite(Number(page)) && Number(page) > 0 ? Number(page) : 1;
  const start = (safePage - 1) * articlesPerPage;
  const rawPageItems = sortedArticles.slice(start, start + articlesPerPage).map(articleSummary);
  const rawAllItems = sortedArticles.map(articleSummary);
  const { variants } = await getProjectImageFiles(rawAllItems);

  return {
    items: attachThumbnailSrcSet(rawPageItems, variants),
    allItems: attachThumbnailSrcSet(rawAllItems, variants),
    page: safePage,
    pageLinks: blogPageNumbers.map(blogPagePath),
  };
}

export function getArticleSummaries(slugs) {
  return slugs.map(getArticleBySlug).filter(Boolean).map(articleSummary);
}

export function getArticleDetail(article) {
  return {
    ...articleSummary(article),
    modifiedDateISO: article.modifiedDateISO,
    author: article.author,
    body: article.body,
    answer: article.answer,
    technicalReviewer: article.technicalReviewer,
    quote: article.quote,
    surveyRequest: article.surveyRequest,
  };
}

export function getArticleNavigation(article) {
  const tags = (article.tags ?? []).flatMap((tag) => {
    if (typeof tag === "string") return [{ label: tag }];
    if (tag.href) return [{ label: tag, href: tag.href }];
    if (tag.slug === article.slug) return [];
    if (tag.slug && getArticleBySlug(tag.slug)) {
      return [{ label: tag, href: `/blog/${tag.slug}` }];
    }
    return [{ label: tag }];
  });

  const matchingArticles = sortedArticles.filter(
    (item) => item.category?.id === article.category?.id,
  );
  const relatedSlugs = new Set([
    ...(article.tags ?? []).map((tag) => tag.slug).filter(Boolean),
    ...matchingArticles.map((item) => item.slug),
    ...sortedArticles.map((item) => item.slug),
  ]);
  relatedSlugs.delete(article.slug);

  return {
    visibleTags: tags.slice(0, 8),
    relatedArticles: getArticleSummaries([...relatedSlugs]).slice(0, 3),
  };
}