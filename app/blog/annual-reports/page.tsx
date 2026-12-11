import ReportArchiveView from '@/components/ReportArchiveView';

export const metadata = {
  title: 'Annual Reports | Dinabandhu Foundation',
  description:
    'Annual audited financial statements, Indian Trust Act 1882 governance disclosures, and Section 12AA & 80G compliance reports.',
};

export default function BlogAnnualReportsPage() {
  return <ReportArchiveView sectionId="annual-reports" />;
}
