import { useEffect } from 'react';
import { business } from '../../config/business';
import defaultImage from '../../assets/fan-motor-winding-service-5.jpg';
import {
  FORCE_NOINDEX,
  canonicalFor,
  absoluteAssetUrl,
} from '../../lib/site';

function setMeta(attribute, key, content) {
  if (!content) return;
  let tag = document.head.querySelector(
    `meta[${attribute}="${key}"]`,
  );
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function removeMeta(attribute, key) {
  document.head
    .querySelectorAll(`meta[${attribute}="${key}"]`)
    .forEach((tag) => tag.remove());
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Keeps the document head in sync during client-side navigation.
 * The same tags are rendered into the static HTML at build time, so crawlers
 * get page-specific metadata without running JavaScript.
 */
export default function PageMeta({
  title,
  description,
  path,
  image = defaultImage,
  noindex = false,
}) {
  useEffect(() => {
    document.title = title || business.name;

    setMeta('name', 'description', description);
    setMeta('name', 'author', business.name);

    const isNoindex = FORCE_NOINDEX || noindex;
    const canonical = isNoindex ? '' : canonicalFor(path || '/');
    setCanonical(canonical);

    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', business.name);
    setMeta('property', 'og:locale', 'en_AE');

    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    if (canonical) {
      setMeta('property', 'og:url', canonical);
    } else {
      removeMeta('property', 'og:url');
    }

    const absoluteImage = absoluteAssetUrl(image);
    if (absoluteImage) {
      setMeta('name', 'twitter:card', 'summary_large_image');
      setMeta('property', 'og:image', absoluteImage);
      setMeta('name', 'twitter:image', absoluteImage);
    } else {
      setMeta('name', 'twitter:card', 'summary');
      removeMeta('property', 'og:image');
      removeMeta('name', 'twitter:image');
    }

    if (isNoindex) {
      setMeta('name', 'robots', 'noindex, nofollow');
    } else {
      setMeta('name', 'robots', 'index, follow');
    }
  }, [title, description, path, image, noindex]);

  return null;
}
