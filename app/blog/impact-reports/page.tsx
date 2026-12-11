import ReportArchiveView from '@/components/ReportArchiveView';

export const metadata = {
  title: 'Impact Reports | Dinabandhu Foundation',
  description:
    'Thematic impact evaluations across green skills, youth livelihoods, mobile preventive clinics, and CSR outcomes in Odisha.',
};

export default function BlogImpactReportsPage() {
  return <ReportArchiveView sectionId="impact-reports" />;
}
