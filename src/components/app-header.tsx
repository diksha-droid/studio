import { LayoutGrid } from 'lucide-react';

export function AppHeader() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center">
          <div className="flex items-center gap-3">
            <LayoutGrid className="h-7 w-7 text-primary" />
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              Decision Matrix Pro
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
}
