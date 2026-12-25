import { docsLlms } from '@/lib/source';
import { i18n } from '@/lib/i18n';

export const revalidate = false;
// other paths are 404s, never cached responses
export const dynamicParams = false;

export async function GET(_req: Request, { params }: RouteContext<'/[lang]/llms.mdx/[...path]'>) {
  const { lang, path } = await params;
  // the URLs of a language may hide its locale
  const file =
    (await docsLlms.serve(`/${lang}/${path.join('/')}`, lang)) ?? (await docsLlms.serve(`/${path.join('/')}`, lang));
  return file ?? new Response(null, { status: 404 });
}

export async function generateStaticParams() {
  const params: { lang: string; path: string[] }[] = [];
  for (const lang of i18n.languages) {
    for (const file of await docsLlms.files(lang)) {
      const path = decodeURI(file).slice(1).split('/');
      if (path[0] === lang) path.shift();
      params.push({ lang, path });
    }
  }
  return params;
}
