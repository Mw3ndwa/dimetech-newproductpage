import { CommonHero, ContactForm, Map } from "@/components/common";
import { ContactContent } from "@/components/contact";

const ContactPage = () => {
  return (
    <>
      <CommonHero title="Contact Us" />
      <Map />
      <ContactContent />
      <ContactForm />
    </>
  );
};

export default ContactPage;
