"use client";

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { MapPin, Tag, MessageSquare, CheckCircle, Clock, AlertTriangle, ChevronRight } from 'lucide-react';

import type { Incident, IncidentCategory, IncidentStatus, User } from '@/types';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import { Leaderboard } from './Leaderboard';

interface CommunityDashboardProps {
  incidents: Incident[];
  users: User[];
}

const statusIcons: Record<IncidentStatus, React.ReactNode> = {
  Pending: <Clock className="h-4 w-4 text-yellow-500" />,
  Verified: <CheckCircle className="h-4 w-4 text-green-500" />,
  Resolved: <AlertTriangle className="h-4 w-4 text-blue-500" />,
};

const statusColors: Record<IncidentStatus, string> = {
  Pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  Verified: 'bg-green-100 text-green-800 border-green-300',
  Resolved: 'bg-blue-100 text-blue-800 border-blue-300',
};

const categories: IncidentCategory[] = ['Illegal Cutting', 'Pollution/Dumping', 'Land Reclamation', 'Other'];

export function CommunityDashboard({ incidents, users }: CommunityDashboardProps) {
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(incidents[0] || null);
  const [activeTab, setActiveTab] = useState<string>('All');

  const filteredIncidents = useMemo(() => {
    if (activeTab === 'All') return incidents;
    return incidents.filter(incident => incident.category === activeTab);
  }, [incidents, activeTab]);

  return (
    <div className="container mx-auto p-4 md:p-6 grid gap-6 lg:grid-cols-3 xl:grid-cols-4">
      <div className="lg:col-span-2 xl:col-span-3">
        <div className="grid gap-6 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Incidents Map</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden border">
                <Image
                  src="https://picsum.photos/seed/map/1200/675"
                  alt="Map of incidents"
                  data-ai-hint="aerial map"
                  fill
                  className="object-cover"
                />
                {filteredIncidents.map(incident => (
                  <button
                    key={incident.id}
                    className={cn(
                      "absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform",
                      selectedIncident?.id === incident.id ? 'scale-125 z-10' : 'scale-100'
                    )}
                    style={{ 
                      top: `${(incident.location.lat - 12.95) * 250}%`,
                      left: `${(incident.location.lng - 77.58) * 250}%`,
                    }}
                    onClick={() => setSelectedIncident(incident)}
                    aria-label={`View incident ${incident.id}`}
                  >
                    <MapPin className={cn(
                      "h-8 w-8 drop-shadow-lg",
                      incident.status === 'Pending' && 'text-yellow-400',
                      incident.status === 'Verified' && 'text-primary',
                      incident.status === 'Resolved' && 'text-blue-500',
                      selectedIncident?.id === incident.id ? 'text-accent' : ''
                    )} fill="currentColor" />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-6 xl:col-span-1">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 xl:grid-cols-2">
                <TabsTrigger value="All">All</TabsTrigger>
                {categories.map(cat => <TabsTrigger key={cat} value={cat} className="hidden md:flex xl:flex">{cat.split('/')[0]}</TabsTrigger>)}
              </TabsList>
            </Tabs>
            
            <Card className="flex-1">
              <CardHeader>
                <CardTitle>{activeTab} Incidents ({filteredIncidents.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[450px]">
                  <div className="flex flex-col gap-4 pr-4">
                    {filteredIncidents.map(incident => (
                      <button
                        key={incident.id}
                        onClick={() => setSelectedIncident(incident)}
                        className={cn(
                          "w-full text-left p-3 rounded-lg border transition-all",
                          selectedIncident?.id === incident.id ? 'bg-secondary ring-2 ring-primary' : 'hover:bg-secondary/80'
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3 min-w-0">
                             <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
                               <Image src={incident.photoUrl} alt="Incident" width={48} height={48} className="object-cover w-full h-full" data-ai-hint="mangrove damage" />
                             </div>
                             <div className='min-w-0'>
                               <p className="font-semibold truncate text-sm">{incident.description}</p>
                               <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                                 <div className="flex items-center gap-1">
                                   <Tag className="h-3 w-3" />
                                   <span>{incident.category}</span>
                                 </div>
                                 <div className="flex items-center gap-1">
                                   {statusIcons[incident.status]}
                                   <span>{incident.status}</span>
                                 </div>
                               </div>
                             </div>
                          </div>
                          <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0 ml-2" />
                        </div>
                      </button>
                    ))}
                    {filteredIncidents.length === 0 && (
                      <div className="text-center text-muted-foreground py-10">
                        No incidents found for this category.
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <div className="lg:col-span-1 xl:col-span-1">
        <Leaderboard users={users} />
      </div>
    </div>
  );
}
