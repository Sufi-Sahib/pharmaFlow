import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function PharmaEasyLogo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("inline-block font-bold text-primary", className)} {...props}>
      <span className="text-xl">Pharma</span>
      <span className="text-2xl text-white bg-primary rounded-md px-1">Easy</span>
      <span className="text-sm align-top"> (v.1)</span>
    </div>
  );
}
