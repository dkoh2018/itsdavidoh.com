import { PostList } from "./_components/posts/post-list";
import { getAllPosts, getFeaturedPosts } from "../lib/api";
import { Section } from "./_components/section";
import Link from "next/link";
import { LightBoardSection } from "./_components/lightboardsection";
import SocialMediaIcons from "./_components/socialmediaicons";

export default function Index() {
  const allPosts = getAllPosts();
  const featuredPosts = getFeaturedPosts();

  return (
    <>
      <LightBoardSection />
      <Section title="">
        <p className="mb-4">
          data engineer, previously finance. i spent years around markets —
          research, trading, and the data underneath both.
        </p>
        <p className="mb-4">
          this site is for notes when something is worth keeping. finance,
          systems, and whatever else holds up after a week.
        </p>
      </Section>

      <Section title="writing">
        {featuredPosts.length > 0 && <PostList posts={featuredPosts} />}
        {allPosts.length > featuredPosts.length && (
          <Link href={`/posts`} className="text-sm underline text-miami-blue">
            all posts
          </Link>
        )}
      </Section>
      <SocialMediaIcons />
    </>
  );
}
