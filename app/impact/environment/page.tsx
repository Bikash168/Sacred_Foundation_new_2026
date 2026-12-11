import ImpactCategoryView from '@/components/ImpactCategoryView';

export const metadata = {
  title: 'Environment & Climate Action Stories | Dinabandhu Foundation',
  description:
    'Documented agroforestry, rainwater harvesting, and climate resilience stories across Koraput, Nuapada, and coastal Odisha.',
};

export default function ImpactEnvironmentPage() {
  return <ImpactCategoryView categoryId="environment" />;
}
