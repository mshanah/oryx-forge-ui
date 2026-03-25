import React from 'react';
import { EmptyState } from '@/components/ui/empty-state';
import { Settings } from 'lucide-react';

interface Props {
  title: string;
  description: string;
}

export function PlaceholderPage({ title, description }: Props) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">{title}</h1>
      <EmptyState
        icon={<Settings className="h-12 w-12" />}
        title={`${title} Editor`}
        description={description}
      />
    </div>
  );
}
