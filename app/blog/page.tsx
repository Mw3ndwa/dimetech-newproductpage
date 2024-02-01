import CommonHero from "../components/common/common-hero";

import ContactForm from "../components/common/contact-form";
import BlogContent from "./components/blog-content";

const Blog = async () => {
  return (
    <>
      <CommonHero title="Tech Blog" />
      <BlogContent />

      <ContactForm />
    </>
  );
};

export default Blog;
