import ContactEnquiryView from '@/components/ContactEnquiryView';

export const metadata = {
  title: 'Admission / Training Enquiry | Dinabandhu Foundation',
  description:
    'Enquire about SkillEM DDU-GKY/PMKVY vocational trades, green skills workshops, or Trident Academy technical programs.',
};

export default function AdmissionTrainingEnquiryPage() {
  return <ContactEnquiryView mode="admission" />;
}
