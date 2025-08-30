import { CommunityDashboard } from '@/components/dashboard/CommunityDashboard';
import { Header } from '@/components/dashboard/Header';
import { incidents as allIncidents } from '@/data/incidents';
import { users as allUsers } from '@/data/users';

export default function Home() {
  // Calculate points for each user
  const usersWithPoints = allUsers.map(user => {
    const points = allIncidents.filter(incident => incident.reporter === user.name).length * 10;
    return { ...user, points };
  }).sort((a, b) => b.points - a.points);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <CommunityDashboard incidents={allIncidents} users={usersWithPoints} />
      </main>
    </div>
  );
}
