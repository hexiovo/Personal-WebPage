import { getCollection } from 'astro:content';

export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => {
    return !data.draft;
  });

  return posts
    .filter((post) => post.data.pubDate) // ✔ 防止空日期
    .sort((a, b) => {
      const dateA = new Date(a.data.pubDate).getTime();
      const dateB = new Date(b.data.pubDate).getTime();

      return dateB - dateA;
    });
}