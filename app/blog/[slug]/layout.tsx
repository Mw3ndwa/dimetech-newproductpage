"use client";
import React, { PropsWithChildren } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { BASE_URL } from "@/app/config";

const BlogDetailLayout = ({ children }: PropsWithChildren) => {
  const pathname = usePathname();
  const PAGE_URL = BASE_URL + pathname;
  const PAGE_IDENTIFIER = pathname.replace("/blog/", "");
  console.log(PAGE_IDENTIFIER, PAGE_URL);
  return (
    <>
      {children}
      {/* <Script>
        {`
            var disqus_config = function () {  
              this.page.identifier = ${PAGE_IDENTIFIER};
              };
             (function() { // DON'T EDIT BELOW THIS LINE
             var d = document, s = d.createElement('script');
            s.src = 'https://dime-2.disqus.com/embed.js';
            s.setAttribute('data-timestamp', +new Date());
            (d.head || d.body).appendChild(s);
            })();
            `}
      </Script> */}
    </>
  );
};

export default BlogDetailLayout;
