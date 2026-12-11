import ContactEnquiryView from '@/components/ContactEnquiryView';

export const metadata = {
  title: 'Partnership Enquiry | Dinabandhu Foundation',
  description:
    'Submit an institutional, university, NGO, employer, or corporate Schedule VII CSR partnership enquiry.',
};

export default function PartnershipEnquiryPage() {
  return <ContactEnquiryView mode="partnership" />;
}
