import { Link } from 'react-router-dom';
import { Home, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl sm:text-2xl font-bold text-primary">
            RealEstate
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Button asChild variant="ghost" size="sm" className="sm:size-default">
              <Link to="/">
                <Home className="sm:mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
            </Button>
            <Button asChild size="sm" className="sm:size-default">
              <Link to="/create">
                <Plus className="sm:mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Create Listing</span>
                <span className="sm:hidden">Create</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

