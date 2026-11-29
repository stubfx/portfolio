// Structured data for search engines (schema.org JSON-LD, one @graph per page): who Luca is, and what each page is
// (Luca: "make sure this portfolio is literally a SEO spammer without altering the words in it"). It only restates
// what the pages say: no hidden text, no keyword lists. The person's facts are the CV's (content/cv.md, from the
// master CV in the private career repo): change them together.
import { ORIGIN } from './outputs.mjs';

export const PERSON_ID = `${ORIGIN}/#luca`;
const SITE_ID = `${ORIGIN}/#site`;

export const PERSON = {
  '@type': 'Person', '@id': PERSON_ID, name: 'Luca Molluso', jobTitle: 'Technical Artist',
  description: "Technical Artist, AI and real-time 3D: an engineer's backbone with an art director's eye.",
  url: `${ORIGIN}/`, email: 'mailto:info@lucamolluso.com',
  sameAs: ['https://www.linkedin.com/in/luca-molluso', 'https://github.com/stubfx'],
  address: { '@type': 'PostalAddress', addressLocality: 'Rome', addressCountry: 'IT' },
  worksFor: { '@type': 'Organization', name: 'Accenture Song' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'AANT, Accademia delle Arti e Nuove Tecnologie' },
    { '@type': 'EducationalOrganization', name: 'ITIS M. Faraday' },
    { '@type': 'EducationalOrganization', name: 'Conservatorio di Santa Cecilia' },
  ],
  knowsAbout: ['Technical art', 'Real-time 3D', 'Look development', 'Procedural modeling', 'Blender', 'Unreal Engine', 'Unity',
    'Babylon.js', 'WebGL', 'Generative AI', 'Agentic AI workflows', 'Code generation', 'Image generation', 'Video generation', 'LoRA training',
    'ControlNet', 'ComfyUI', 'Local LLMs', 'Art direction', 'Typography',
    'Brand identity', 'UX/UI design', 'Design systems', 'Vue.js', 'JavaScript', 'Kotlin', 'Android development', 'Game modding'],
  knowsLanguage: ['it', 'en'],
};

const name = (title) => title.replace(/\.$/, '');
const LUCA = { '@type': 'Person', '@id': PERSON_ID, name: 'Luca Molluso', url: `${ORIGIN}/` }; // by reference: the full profile is on the homepage, About and CV

/**
 * @param {object} page
 * @param {{url: string, image: string, description: string, links: (page: object) => {url: string, name: string}[],
 *   blog?: {name: string, url: string, posts: {headline: string, url: string, datePublished: string}[], published: string|null, modified: string|null}}} at
 *   url and image absolute; links: the linked items of the page's file lists, resolved; blog: the notes page's name and url,
 *   its newest notes, and this page's dates when it is a note (schema.org calls them a Blog and its BlogPostings)
 * @returns {object[]} the page's @graph, or [] when it has nothing to declare
 */
export function graph(page, { url, image, description, links, blog }) {
  if (page.path === 'index.md') {
    return [{ '@type': 'WebSite', '@id': SITE_ID, url: `${ORIGIN}/`, name: 'Luca Molluso', description, inLanguage: 'en', publisher: { '@id': PERSON_ID } }, PERSON];
  }
  if (page.path === 'about.md' || page.path === 'cv.md') {
    return [{ '@type': 'ProfilePage', url, name: page.path === 'cv.md' ? 'CV' : name(page.title), description, mainEntity: { '@id': PERSON_ID }, isPartOf: { '@id': SITE_ID } }, PERSON];
  }
  if (page.path === 'projects.md') {
    const items = links(page).map((l, k) => ({ '@type': 'ListItem', position: k + 1, url: l.url, name: l.name }));
    return [{ '@type': 'CollectionPage', url, name: name(page.title), description, author: LUCA, mainEntity: { '@type': 'ItemList', itemListElement: items }, isPartOf: { '@id': SITE_ID } }];
  }
  if (page.path === 'notes.md') {
    return [{ '@type': 'Blog', url, name: name(page.title), description, inLanguage: 'en', author: LUCA, isPartOf: { '@id': SITE_ID },
      blogPost: blog.posts.map((p) => ({ '@type': 'BlogPosting', ...p })) }];
  }
  if (blog?.published) {
    return [
      { '@type': 'BlogPosting', headline: name(page.title), description, url, image, datePublished: blog.published, dateModified: blog.modified,
        inLanguage: 'en', author: LUCA, mainEntityOfPage: url, isPartOf: { '@type': 'Blog', url: blog.url } },
      { '@type': 'BreadcrumbList', itemListElement: [['Luca Molluso', `${ORIGIN}/`], [blog.name, blog.url], [name(page.title), url]]
        .map(([n, item], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item })) },
    ];
  }
  if (page.path.startsWith('work/')) {
    return [
      { '@type': 'CreativeWork', url, name: name(page.title), description, image, inLanguage: 'en', author: LUCA },
      { '@type': 'BreadcrumbList', itemListElement: [['Luca Molluso', `${ORIGIN}/`], ['Projects', `${ORIGIN}/projects/`], [name(page.title), url]]
        .map(([n, item], k) => ({ '@type': 'ListItem', position: k + 1, name: n, item })) },
    ];
  }
  return [];
}
