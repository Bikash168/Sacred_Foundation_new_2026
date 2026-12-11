import ReportArchiveView from '@/components/ReportArchiveView';

export const metadata = {
  title: 'Event Reports | Dinabandhu Foundation',
  description:
    'Proceedings and summaries from conclaves, coastal health yatras, and DDU-GKY/PMKVY mobilization drives across Odisha.',
};

export default function BlogEventReportsPage() {
  return <ReportArchiveView sectionId="event-reports" />;
}
