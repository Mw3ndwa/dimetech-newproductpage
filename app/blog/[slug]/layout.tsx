import React, { PropsWithChildren } from "react";
import Script from "next/script";

const BlogDetailLayout = ({ children }: PropsWithChildren) => {
  return (
    <>
      {children}
      <Script>
        {`
             (function() { // DON'T EDIT BELOW THIS LINE
             var d = document, s = d.createElement('script');
            s.src = 'https://dime-2.disqus.com/embed.js';
            s.setAttribute('data-timestamp', +new Date());
            (d.head || d.body).appendChild(s);
            })();
            `}
      </Script>
    </>
  );
};

export default BlogDetailLayout;
