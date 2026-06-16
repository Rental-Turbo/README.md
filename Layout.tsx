import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const NAV = [
  { label: 'Features', href: '/turbotenant-features' },
  { label: 'Screening', href: '/turbotenant-tenant-screening' },
  { label: 'Schedule Tour', href: '/turbotenant-rental-application' },
  { label: 'Rent Collection', href: '/turbotenant-collect-rent-payments-online' },
  { label: 'Leases', href: '/turbotenant-rental-lease-agreement' },
  { label: 'Maintenance', href: '/turbotenant-rental-property-maintenance' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const isOnboarding = loc.pathname === '/onboarding';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!isOnboarding && <Header open={open} setOpen={setOpen} />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!isOnboarding && <Footer />}
    </div>
  );
}

function Header({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <Logo size="sm" />
          <span>VIVIA Property</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {NAV.map(n => (
            <Link key={n.href} to={n.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link to="/turbotenant-login">
            <Button variant="ghost" size="sm">Log In</Button>
          </Link>
          <Link to="/onboarding">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t bg-background px-4 py-4 space-y-3">
          {NAV.map(n => (
            <Link key={n.href} to={n.href} onClick={() => setOpen(false)} className="block text-sm py-1.5 text-muted-foreground">
              {n.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-2">
            <Link to="/turbotenant-login" className="flex-1"><Button variant="outline" className="w-full" size="sm">Log In</Button></Link>
            <Link to="/onboarding" className="flex-1"><Button className="w-full" size="sm">Get Started</Button></Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-background/80 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Logo size="sm" />
              <span className="font-bold text-background">VIVIA Property</span>
            </div>
            <p className="text-sm leading-relaxed">All-in-one rental management powered by TurboTenant. List, screen, lease, and collect rent online.</p>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3 text-sm">Landlord Tools</h4>
            <div className="space-y-2 text-sm">
              <Link to="/turbotenant-advertise-rental-property" className="block hover:text-background transition-colors">Advertise Property</Link>
              <Link to="/turbotenant-tenant-screening" className="block hover:text-background transition-colors">Tenant Screening</Link>
              <Link to="/turbotenant-collect-rent-payments-online" className="block hover:text-background transition-colors">Rent Collection</Link>
              <Link to="/turbotenant-rental-property-maintenance" className="block hover:text-background transition-colors">Maintenance</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3 text-sm">Documents</h4>
            <div className="space-y-2 text-sm">
              <Link to="/turbotenant-rental-lease-agreement" className="block hover:text-background transition-colors">Lease Agreements</Link>
              <Link to="/turbotenant-rental-forms" className="block hover:text-background transition-colors">Rental Forms</Link>
              <Link to="/turbotenant-esign" className="block hover:text-background transition-colors">E-Signatures</Link>
              <Link to="/turbotenant-rental-application" className="block hover:text-background transition-colors">Applications</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3 text-sm">Resources</h4>
            <div className="space-y-2 text-sm">
              <Link to="/turbotenant-home-guide" className="block hover:text-background transition-colors">Getting Started</Link>
              <Link to="/turbotenant-autopilot" className="block hover:text-background transition-colors">Autopilot</Link>
              <Link to="/turbotenant-rental-accounting" className="block hover:text-background transition-colors">Accounting</Link>
              <Link to="/turbotenant-condition-reports" className="block hover:text-background transition-colors">Condition Reports</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-background/20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} VIVIA Property Management. All rights reserved.</p>
          <p>lease@viviaproperty.com</p>
        </div>
      </div>
    </footer>
  );
}
