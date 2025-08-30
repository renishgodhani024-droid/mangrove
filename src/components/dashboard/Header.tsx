"use client";

import { useState } from 'react';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MangroveIcon } from '@/components/icons/MangroveIcon';
import { ReportIncidentSheet } from './ReportIncidentSheet';

export function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <MangroveIcon className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold text-foreground">Mangrove Sentinel</h1>
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <Button onClick={() => setIsSheetOpen(true)} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <PlusCircle className="mr-2 h-5 w-5" />
            Report Incident
          </Button>
          <Avatar>
            <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User" data-ai-hint="person avatar"/>
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </header>
      <ReportIncidentSheet open={isSheetOpen} onOpenChange={setIsSheetOpen} />
    </>
  );
}
