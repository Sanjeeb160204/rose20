import { RoyalHouseApp } from '@/components/RoyalHouseApp';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  return <RoyalHouseApp initialAuthenticated={false} />;
}
