import ReportArchiveView from '@/components/ReportArchiveView';

export const metadata = {
  title: 'Newsletters | Dinabandhu Foundation',
  description:
    'Quarterly field newsletters highlighting coastal SHG cooperatives, green skilling drives, and mobile health outreach in Odisha.',
};

export default function BlogNewslettersPage() {
  return <ReportArchiveView sectionId="newsletters" />;
}
