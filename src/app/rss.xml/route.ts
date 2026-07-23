import { blogPosts, t as tl } from "@/lib/content";
import { CLINIC } from "@/constants/clinic";

export async function GET() {
  const items = blogPosts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${tl(post.title, "en")}]]></title>
      <link>${CLINIC.url}/en/blog/${post.slug}</link>
      <guid>${CLINIC.url}/en/blog/${post.slug}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[${tl(post.excerpt, "en")}]]></description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${CLINIC.name} Journal</title>
    <link>${CLINIC.url}</link>
    <description>Insights on orthodontics, implants, and smile design.</description>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}
