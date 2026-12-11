import ImpactCategoryView from '@/components/ImpactCategoryView';

export const metadata = {
  title: 'Preventive Health & Safe Water Stories | Dinabandhu Foundation',
  description:
    'Documented field stories and health camp metrics covering clean drinking water, maternal nutrition, and preventive screening in Odisha.',
};

export default function ImpactHealthPage() {
  return <ImpactCategoryView categoryId="health" />;
}
