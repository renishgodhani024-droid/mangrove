import { CommunityDashboard } from '@/components/dashboard/CommunityDashboard';
import { incidents as allIncidents } from '@/data/incidents';
import { users as allUsers } from '@/data/users';

export default function DashboardPage() {
  // Calculate points for each user
  const usersWithPoints = allUsers.map(user => {
    const points = allIncidents.filter(incident => incident.reporter === user.name).length * 10;
    return { ...user, points };
  }).sort((a, b) => b.points - a.points);

  return (
    <main className="flex-1">
      <CommunityDashboard incidents={allIncidents} users={usersWithPoints} />
    </main>
  );
}
