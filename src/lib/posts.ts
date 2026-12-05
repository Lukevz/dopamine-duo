import { getCollection } from 'astro:content';

export async function getPublishedPosts() {
  const posts = await getCollection('posts', ({ data }) => data.draft !== true);
  return posts.sort((a, b) => stamp(b.data.date) - stamp(a.data.date));
}

function stamp(date: Date) {
  const value = date instanceof Date ? date : new Date(date);
  return value.getTime();
}

export function formatDate(date: Date) {
  const value = date instanceof Date ? date : new Date(date);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(value);
}
