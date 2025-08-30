"use client";

import Image from 'next/image';
import { Crown, Star } from 'lucide-react';
import type { User } from '@/types';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface LeaderboardProps {
  users: User[];
}

const getTrophyColor = (rank: number) => {
  if (rank === 0) return "text-yellow-400";
  if (rank === 1) return "text-gray-400";
  if (rank === 2) return "text-yellow-600";
  return "text-muted-foreground";
};

export function Leaderboard({ users }: LeaderboardProps) {
  const topUsers = users.slice(0, 10);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Top Reporters</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        {topUsers.length > 0 ? (
          <div className="flex-1">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40px]">Rank</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead className="text-right">Points</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topUsers.map((user, index) => (
                  <TableRow key={user.id} className={cn(index < 3 && 'font-bold')}>
                    <TableCell>
                      <div className="flex justify-center items-center">
                        {index < 3 ? (
                          <Crown className={cn("h-6 w-6", getTrophyColor(index))} />
                        ) : (
                          <span className="text-muted-foreground">{index + 1}</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="person avatar"/>
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span>{user.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <div className="flex items-center justify-end gap-1">
                          <span className='font-bold'>{user.points}</span>
                          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400"/>
                       </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-muted-foreground">No reporters yet. Be the first!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
