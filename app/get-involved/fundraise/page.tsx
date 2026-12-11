import GetInvolvedDetailView from '@/components/GetInvolvedDetailView';

export const metadata = {
  title: 'Fundraise For Us | Dinabandhu Foundation',
  description:
    'Organize peer-to-peer, workplace, or alumni fundraising campaigns for village clinics, green skills, and women SHGs in Odisha with 80G tax relief.',
};

export default function FundraisePage() {
  return <GetInvolvedDetailView pathwayId="fundraise" />;
}
