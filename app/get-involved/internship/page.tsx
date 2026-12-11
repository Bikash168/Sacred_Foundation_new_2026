import GetInvolvedDetailView from '@/components/GetInvolvedDetailView';

export const metadata = {
  title: 'Internship | Dinabandhu Foundation',
  description:
    'Student internships across social work, public health, engineering, climate action, and CSR evaluation in Odisha.',
};

export default function InternshipPage() {
  return <GetInvolvedDetailView pathwayId="internship" />;
}
