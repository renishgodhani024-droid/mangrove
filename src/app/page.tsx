import { CommunityDashboard } from '@/components/dashboard/CommunityDashboard';
import { Header } from '@/components/dashboard/Header';
import { incidents as allIncidents } from '@/data/incidents';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <CommunityDashboard incidents={allIncidents} />
      </main>
    </div>
  );
}
