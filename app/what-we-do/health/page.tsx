import PillarDetailView from '@/components/PillarDetailView';

export const metadata = {
  title: 'Health | Dinabandhu Foundation',
  description:
    'Preventive healthcare, medical screening, maternal and child nutrition, and rural health outreach initiatives by Dinabandhu Foundation.',
};

export default function HealthPage() {
  return <PillarDetailView pillarId="health" />;
}
