import ContactEnquiryView from '@/components/ContactEnquiryView';

export const metadata = {
  title: 'Enquiry Form | Dinabandhu Foundation',
  description:
    'Send a general enquiry regarding Dinabandhu Foundation programs, volunteering, field camps, or media requests.',
};

export default function EnquiryFormPage() {
  return <ContactEnquiryView mode="general" />;
}
