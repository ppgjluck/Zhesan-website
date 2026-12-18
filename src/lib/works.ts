import { u } from './url';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;

/** 已發布作品，最新完工的在前 */
export async function getWorks(): Promise<Work[]> {
  const works = await getCollection('works', ({ data }) => !data.draft);
  return works.sort((a, b) => b.data.completed.getTime() - a.data.completed.getTime());
}

export const workUrl = (w: Work) => u(`/work/${w.id}/`);
export const workYear = (w: Work) => w.data.completed.getFullYear();
