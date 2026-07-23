import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const notas = (await getCollection('notas', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: 'aristeo ibarra — notas',
    description: 'El cuaderno público de Aristeo Ibarra. Construye software; escribe de lo que va aprendiendo y de lo que tiene ganas de compartir.',
    site: context.site,
    items: notas.map((nota) => ({
      title: nota.data.title,
      pubDate: nota.data.date,
      link: `/notas/${nota.id}`,
    })),
    customData: '<language>es-mx</language>',
  });
}
