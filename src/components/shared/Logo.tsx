import { BrainCircuit } from 'lucide-react';
import type { FC } from 'react';

export const Logo: FC = () => {
  return (
    <div className="flex items-center gap-2">
      <BrainCircuit className="h-6 w-6 text-primary" />
      <h1 className="text-xl font-bold text-foreground font-headline">AI Workshop Registry</h1>
    </div>
  );
};
