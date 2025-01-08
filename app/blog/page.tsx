import { BlogContent } from "@/components/blog";
import { CommonHero, ContactForm } from "@/components/common";

const Blog = async () => {
  return (
    <>
      <CommonHero title="Tech Blog" />
      <BlogContent />
      <ContactForm mt="6rem" />
    </>
  );
};

export default Blog;
