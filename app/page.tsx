import { ContactForm } from "@/components/common";
import {
  AboutUs,
  Clients,
  Hero,
  LatestNews,
  OurServices,
  OurStats,
} from "@/components/home";
import { CMS_URL } from "@/config";
import { HomePageData } from "@/types";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import axios from "axios";
import fs from "fs";

const CaseStudiesSection = dynamic(
  () => import("../components/home/case-study"),
  {
    ssr: false,
  }
);

export default async function Home() {
  const data = await getHomepageData();

  return (
    <>
      <Hero />
      <OurServices services={data.services} />
      <AboutUs />
      <OurStats />
      <CaseStudiesSection case_studies={data.case_studies} />
      <Clients clients={data.clients} />
      <LatestNews blogs={data.blogs} />
      <ContactForm />
    </>
  );
}

async function getHomepageData() {
  let url = `${CMS_URL}items/homepage/?fields=*,services.*,case_studies.*,blogs.*,clients.*`;
  return data.data;

  /* try {
    const res = await axios.get(url, {
      timeout: 10000,
    });

    const data: HomePageData = res.data;

    fs.writeFileSync("data.json", JSON.stringify(data, null, 2));

    return data.data;
  } catch (error) {
    console.error("Error fetching homepage data", error);
    return notFound();
  }
  */
}

let data = {
  data: {
    id: 1,
    services: [
      {
        slug: "bespoke-software",
        title: "Enterprise Software Solutions",
        display_image_in_cards: "ce26fee6-d273-4f77-884f-6af3b47d49d0",
        excerpt:
          "Our comprehensive tailored software solutions improve operational effiency by streamlining your business workflows. We design and implement ERPs, CRMs and any other enterprise-level software. \n\nWhether you need a complex enterprise system or a sleek mobile app, our custom software solutions are designed to streamline operations, boost efficiency, and drive growth.",
        thumbnail: "ee6d8070-62b0-4057-9cca-34d820870f18",
        content:
          "<p>In the bustling city of Nairobi, Kenya, where innovation knows no bounds and businesses strive for excellence, Dimetech Group has been leading the charge in delivering exceptional bespoke software systems. Our tailored solutions are reshaping the way local organizations operate and succeed in this dynamic environment. &nbsp;</p>\n<p>Our software developers are highly professional and use the latest, stable tools and infrastructure to build software solutions that are tailored to your business requirements.&nbsp;</p>\n<h1><span style=\"font-size: 30px; color: #aa1e22;\"><strong>Our solutions are used in different&nbsp; Industries</strong></span></h1>\n<hr />\n<ul>\n<li>Lawfirms: Our Legal client management software helps law firms manage cases, clients records, billing and communication processes.</li>\n<li>Healthcare: Custom ERP specifically designed for healthcare industry helps in enhancing patient care and streamlining business operations.</li>\n<li>Nonprofit Organisations: Tailored enterprise systems for NGO's from ERPs to CRMS helping them easily manage their organisational workflows.</li>\n<li>Real Estate: Dimetch's property management tools are designed with focus on customer centricity.&nbsp; Our designers have a deep understanding of our customer's needs.</li>\n<li>Finance: Software solutions for finance firms which are regulatory-compliant with main focus on security for the finance sector.</li>\n<li>Logistics: Streamlined ERP system with supply chain management to survive in our daily evolving enterprise digital innovation.</li>\n<li>Retail &amp; eCommerce: Battle-tested online platforms which help businesses thrive in the fast-paced digital commerce</li>\n</ul>\n<p>&nbsp;</p>\n<p>&nbsp;</p>\n<p>&nbsp;</p>",
        services_id: 1,
        sdetail: 1,
        date_created: "2024-02-01T13:28:04.013Z",
      },
      {
        slug: "cloud-services",
        title: "Cloud Hosting Services",
        display_image_in_cards: "2aff88ea-4f64-4e84-bd96-3e9d5a65eaef",
        excerpt:
          "At Dimetech, we help you experience the future of technology with our comprehensive, secure, and scalable cloud services with 99% uptime guarantee. From SMEs to enterprise-level organizations, we offer cloud solutions designed to streamline your business operations, ensuring scalibity, flexibility, and optimize modern business growth.",
        thumbnail: "e091f92c-3368-40a6-b2c8-4ad0b3869dbb",
        content:
          '<h2 data-v-0eff98fd=""><span style="font-size: 20px; color: ##1a202c;"><strong><span class="TextRun SCXW104379720 BCX0" lang="EN-GB" xml:lang="EN-GB" data-contrast="auto"><span class="NormalTextRun SCXW104379720 BCX0">At Dimetech, we help you experience the future of technology with our comprehensive, secure, and scalable cloud services. From SMEs to enterprise-level organizations, we offer cloud solutions designed to streamline your business operations, enhance collaboration, and optimize business growth.</span></span></strong></span></h2>\n<h2 data-v-0eff98fd=""><span style="font-size: 30px; color: #aa1e22;"><strong>Powerful solutions for your business needs</strong></span></h2>\n<div class="h-features-reviews-section__features-wrapper" data-v-0eff98fd="">\n<ul>\n<li class="h-features-reviews-section__feature-text"><span data-v-0eff98fd=""><strong>Power &amp; flexibility.</strong> Get lightening speed and resources designed for performamce optimization for resource-intense applications or during traffic spikes .<br /></span></li>\n</ul>\n</div>\n<div class="h-features-reviews-section__features-wrapper" data-v-0eff98fd="">\n<ul>\n<li class="h-features-reviews-section__feature-text"><span data-v-0eff98fd=""><strong>Stable &amp; secure.</strong> Stay online with a 99.9% uptime guarantee. Your data is secured with advanced encyption, daily backups, spam filter for your E-mails and enhanced DDoS protection.</span></li>\n</ul>\n</div>\n<div class="h-features-reviews-section__features-wrapper" data-v-0eff98fd="">\n<ul>\n<li class="h-features-reviews-section__feature-text"><span data-v-0eff98fd=""><strong>Fully managed.</strong> Fast account setup with an intuitive control panel and 24/7 expert support. You will manage everything like a pro, without hiring one.</span></li>\n<li data-leveltext="" data-font="Symbol" data-listid="1" data-list-defn-props="{&quot;335552541&quot;:1,&quot;335559685&quot;:720,&quot;335559991&quot;:360,&quot;469769226&quot;:&quot;Symbol&quot;,&quot;469769242&quot;:[8226],&quot;469777803&quot;:&quot;left&quot;,&quot;469777804&quot;:&quot;&quot;,&quot;469777815&quot;:&quot;multilevel&quot;}" aria-setsize="-1" data-aria-posinset="8" data-aria-level="1"><strong><span data-contrast="auto">Cost-Efficient:</span></strong><span data-contrast="auto"> With a flexible pricing model, you can choose from our different custom packages, reducing overall infrastructure costs and freeing up the budget for innovation.</span></li>\n<li data-leveltext="" data-font="Symbol" data-listid="1" data-list-defn-props="{&quot;335552541&quot;:1,&quot;335559685&quot;:720,&quot;335559991&quot;:360,&quot;469769226&quot;:&quot;Symbol&quot;,&quot;469769242&quot;:[8226],&quot;469777803&quot;:&quot;left&quot;,&quot;469777804&quot;:&quot;&quot;,&quot;469777815&quot;:&quot;multilevel&quot;}" aria-setsize="-1" data-aria-posinset="9" data-aria-level="1"><strong><span data-contrast="auto">Seamless Migration:</span></strong><span data-contrast="auto"> We handle the heavy lifting, ensuring a smooth transition to the cloud with minimal disruption to your operations.</span><span data-ccp-props="{&quot;201341983&quot;:0,&quot;335559739&quot;:160,&quot;335559740&quot;:259}">&nbsp;</span></li>\n</ul>\n</div>',
        services_id: 1,
        sdetail: 1,
        date_created: "2024-02-01T13:28:31.030Z",
      },
      {
        slug: "digital-campaigns",
        title: "Digital Transformation",
        display_image_in_cards: "4f774cc3-f0b5-4643-8c86-660d6d16af33",
        excerpt:
          "With our end-to-end digital transformation tools, we help you integrate digital technology into all areas of your business, fundamentally improving how you deliver value to your clients. We analyse and reshape your business processes by ensuring enhanced customer experience while creating an agile business culture.",
        thumbnail: "eb5af9ef-c2ad-4af4-aee4-71432b6f7032",
        content:
          '<h1><span style="font-size: 30px; color: #aa1e22;"><strong>We combine human skills with technical strengths, to help organisations accelerate their digital transformation efforts and sustain progress over time.<br /></strong></span></h1>\n<p>Our experts begin by evaluating your company&rsquo;s current position and its future aspirations. This involves examining its workforce, technology, and data, as well as its culture, leadership, and governance. We also consider industry trends and potential disruptions. Our goal is to connect the company&rsquo;s digital transformation strategy directly to its business objectives and desired results. Dimetech is committed to defining and achieving measurable business outcomes.</p>\n<h1><span style="font-size: 30px; color: #aa1e22;"><strong>We will guide you through the digital&nbsp; Cosmos</strong></span></h1>\n<ul>\n<li>We help you define a comprehensive digital strategy roadmap that matches with your objectives including a plan to guide you and your team through the transformation journey. Our team of experts will work closely with you to identify challenges, define opportunities and ensure each step is set to achieve measurable results.</li>\n<li>Using our process automation and optimaization tools, we streamline your cureent manual processes to improve efficiency.</li>\n<li>Moving to the cloud to gain flexibility, scalability and cost-effectiveness. With seamless migration of your data and infrastructure, our team ensures peak performance and maximum security in the cloud.</li>\n<li>We update or replace legacy systems that slow down your operations. After essessing your current technology landscape, we provide you with solutions to accelerate your systems speed ensuring enhanced compatibility with modern technologies.</li>\n</ul>',
        services_id: 1,
        sdetail: 1,
        date_created: "2024-02-01T13:28:16.288Z",
      },
    ],
    clients: [
      {
        id: 1,
        logo: "21b914e2-5b11-469a-87d3-0ffcf10d3cbc",
        name: "BNI",
        client_id: 1,
      },
      {
        id: 2,
        logo: "41c3ffe2-23ac-48cf-8a83-4361f428a9be",
        name: "XADO",
        client_id: 1,
      },
      {
        id: 3,
        logo: "ee703991-fee5-4653-b206-79537d153696",
        name: "IAWL",
        client_id: 1,
      },
      {
        id: 4,
        logo: "14bbb259-f10c-4e55-b758-a65a87628d65",
        name: "NOVA",
        client_id: 1,
      },
      {
        id: 5,
        logo: "5884b0ab-5bbf-44a6-96a2-1f1c410cfd28",
        name: "JUPITER",
        client_id: 1,
      },
      {
        id: 6,
        logo: "77ff733f-ed23-4db8-9958-b0f5b5329c46",
        name: "MSI",
        client_id: 1,
      },
      {
        id: 7,
        logo: "7994c08e-3147-4d43-b760-e32978d39b00",
        name: "EPICENTER",
        client_id: 1,
      },
      {
        id: 9,
        logo: "9f962c5c-1862-4e45-bd9b-87391cd8435a",
        name: "OLERAI",
        client_id: 1,
      },
      {
        id: 10,
        logo: "1be15d50-d473-4890-9e06-1eb1b06ad323",
        name: "GVRC",
        client_id: 1,
      },
      {
        id: 11,
        logo: "af74a2a9-6be1-4b26-b16e-1049da7b02a5",
        name: "SMEP",
        client_id: 1,
      },
      {
        id: 12,
        logo: "106d5905-3593-4300-bb31-535230dc9812",
        name: "ALBA",
        client_id: 1,
      },
      {
        id: 13,
        logo: "35e36821-590b-450a-bf72-bad392abcf26",
        name: "COREBEYOND",
        client_id: 1,
      },
      {
        id: 15,
        logo: "5e62789c-5bbb-43eb-a065-23c049cf86f6",
        name: "OXFARM",
        client_id: 1,
      },
    ],
    case_studies: [
      {
        slug: "kymba",
        company_name: "Kymba",
        excerpt:
          "Kymba is a German-based company that specializes in the sale of high-quality jewelry. They wanted to create an e-commerce platform where customers can easily browse and purchase their products online.",
        framework: "Prestashop",
        category: "Ecommerce",
        live_link: "https://kymba.de",
        company_logo: "45780266-6af4-4141-9e4f-8c7bbc6163c3",
        showcase_image: "446cb06a-4498-4034-973b-5df6d31d7df7",
        case_id: 1,
        challenge:
          "The main objective of the website was to provide a user-friendly and informative experience for potential clients, including information about the center 's services, staff, and success rates. Additionally, the website needed to have a clear call to action for potential clients to contact the center for help.",
        solution:
          "The website's design was kept clean and modern, with a focus on showcasing the services and resources offered by Cafric International. Clear navigation was implemented to make it easy for users to find the information they need. A self-assessment tool for substance abuse was added to the website, allowing users to evaluate their substance use and determine their level of risk. The website includes several key sections: Services: This section provides detailed information about the various treatment programs and services offered by Cafric International. Resources: This section provides a wide range of resources, including articles, videos, and links to relevant organizations and support groups, to support individuals and families affected by addiction. A self-assessment tool for substance abuse was added to the website, allowing users to evaluate their substance use and determine their level of risk.",
        result:
          "The website has been successful in increasing awareness of the center's services and making it easy for potential clients to learn more about the program and how to get help. The website has received positive feedback from both potential clients and staff members, and has led to an increase in the number of clients seeking help at the center. The website has also helped to improve the center's reputation and credibility, as it presents a professional and informative image to the public. Overall, the website has been a valuable asset in helping the center to achieve its mission of providing drug and alcohol addiction treatment services to those in need.",
      },
      {
        slug: "plants-kenya",
        company_name: "Plants Kenya",
        excerpt:
          "Plantskenya is a Kenyan-based company that specializes in the sale of plants and flowers. They wanted to create an e-commerce platform where customers can easily browse and purchase their products onl...",
        framework: "Prestashop",
        category: "Ecommerce",
        live_link: "https://plantskenya.com",
        company_logo: "cd72de96-41c7-44eb-898e-2a13829d3d1b",
        showcase_image: "d80b4487-81f6-4bbf-8968-d2aefc5a8dad",
        case_id: 1,
        challenge:
          "The main objective of the website was to provide a user-friendly and informative experience for potential clients, including information about the center 's services, staff, and success rates. Additionally, the website needed to have a clear call to action for potential clients to contact the center for help.",
        solution:
          "The website's design was kept clean and modern, with a focus on showcasing the services and resources offered by Cafric International. Clear navigation was implemented to make it easy for users to find the information they need. A self-assessment tool for substance abuse was added to the website, allowing users to evaluate their substance use and determine their level of risk. The website includes several key sections: Services: This section provides detailed information about the various treatment programs and services offered by Cafric International. Resources: This section provides a wide range of resources, including articles, videos, and links to relevant organizations and support groups, to support individuals and families affected by addiction. A self-assessment tool for substance abuse was added to the website, allowing users to evaluate their substance use and determine their level of risk.",
        result:
          "The website has been successful in increasing awareness of the center's services and making it easy for potential clients to learn more about the program and how to get help. The website has received positive feedback from both potential clients and staff members, and has led to an increase in the number of clients seeking help at the center. The website has also helped to improve the center's reputation and credibility, as it presents a professional and informative image to the public. Overall, the website has been a valuable asset in helping the center to achieve its mission of providing drug and alcohol addiction treatment services to those in need.",
      },
    ],
    blogs: [
      {
        slug: "design-thinking-usability-tests",
        user_created: "f48554ff-b3e6-43bc-aa91-3b2e9cd32957",
        date_created: "2024-02-01T11:54:06.301Z",
        thumbnail: "4597d159-ffc7-42df-bd4e-0243c6178ad1",
        title: "Design thinking usability tests",
        content:
          "<h2>What are usability tests?</h2>\n<p>Usability tests are a method used in user experience (UX) design and product development to evaluate the usability and user experience of a product, service, or prototype. These tests involve observing real users as they interact with the product, with the aim of identifying usability issues, understanding user behavior, and gathering feedback for improvements.</p>\n<h3>The Role of Usability Tests</h3>\n<ol>\n<li>To provide valuable insights and ideas into the usability and user experience of products or prototypes.</li>\n<li>Observe real users as they interact with a product or prototype, uncovering usability issues, pain points, and areas for improvement.</li>\n<li>To identify and address design flaws before finalizing product designs, ultimately leading to more user-friendly and successful products.</li>\n</ol>\n<h2>Understanding Design Thinking</h2>\n<p>Design thinking starts by understanding the needs, perspectives, and emotions of users. This empathetic understanding serves as the foundation for generating innovative solutions that address real user needs and pain points. At its core, design thinking fosters a culture of experimentation and collaboration, where diverse ideas come together to drive innovation.&nbsp;</p>\n<h2>The Synergy Between Design Thinking and Usability Tests</h2>\n<p>Design thinking and usability tests are inherently intertwined, with each informing and enriching the other throughout the product development lifecycle.</p>\n<p>Here's how they complement each other:</p>\n<ol>\n<li>Empathy and Understanding: Design thinking emphasizes empathy and understanding of user needs, which forms the foundation for usability tests. Usability tests provide tangible feedback from real users, validating assumptions and uncovering insights that inform the design process.</li>\n<li>\n<p>Ideation and Prototyping: Design thinking encourages ideation and rapid prototyping to explore innovative solutions. Usability tests enable teams to validate and refine prototypes through real-world testing, ensuring that design decisions are grounded in user feedback and preferences.</p>\n</li>\n<li>\n<p>Iterative Improvement: Both design thinking and usability tests embrace an iterative approach to problem-solving. Design thinking encourages continuous refinement and improvement based on user feedback, while usability tests provide actionable insights to drive iterative design changes.</p>\n</li>\n<li>\n<p>Collaboration and Communication: Design thinking fosters collaboration and communication across multidisciplinary teams, including designers, developers, and end-users. Usability tests facilitate direct engagement with users, promoting open dialogue and collaboration to address usability issues and iterate on design solutions.</p>\n</li>\n<li>\n<p>User-Centric Design: Both design thinking and usability tests prioritize user-centric design, ensuring that products meet the needs, preferences, and expectations of users. By integrating user feedback into the design process, teams can create products that are intuitive, enjoyable, and impactful for users.</p>\n</li>\n</ol>\n<h2>Conclusion</h2>\n<p>Design thinking and usability tests are essential tools in creating user-centric and successful products.&nbsp; Teams leverage the power of design thinking and usability tests to drive innovation, enhance user experiences, and ultimately achieve business success. Let's harness the synergy between design thinking and usability tests to create products that delight and inspire users around the world.</p>\n<p>&nbsp;</p>\n<p>&nbsp;</p>",
        blog_id: 1,
      },
      {
        slug: "digital-marketing-frequently-asked-questions-answered",
        user_created: "f48554ff-b3e6-43bc-aa91-3b2e9cd32957",
        date_created: "2024-02-01T11:49:37.349Z",
        thumbnail: "af08e97f-83e3-48ce-b44f-d6128be5312e",
        title: "Digital marketing frequently asked questions, Answered!",
        content: "<h1>What is digital marketting???</h1>",
        blog_id: 1,
      },
      {
        slug: "frequently-asked-web-design-questions",
        user_created: "f48554ff-b3e6-43bc-aa91-3b2e9cd32957",
        date_created: "2024-02-01T11:52:30.245Z",
        thumbnail: "4e216404-e4bf-47b5-bb82-22a21c0a3abd",
        title: "Frequently asked web design questions",
        content: "<h1>Do you know what FAQs are??</h1>",
        blog_id: 1,
      },
    ],
  },
};
