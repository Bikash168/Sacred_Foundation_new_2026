import GetInvolvedDetailView from '@/components/GetInvolvedDetailView';

export const metadata = {
  title: 'Volunteer | Dinabandhu Foundation',
  description:
    'Join on-ground health camps, native tree plantations, and youth skill mentorship programs across Odisha districts.',
};

export default function VolunteerPage() {
  return <GetInvolvedDetailView pathwayId="volunteer" />;
}
