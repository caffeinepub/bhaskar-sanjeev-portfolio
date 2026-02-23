import { Link, useLocation } from '@tanstack/react-router';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { name: string; path: string }[];
}

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const location = useLocation();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 bottom-0 w-64 bg-card/95 backdrop-blur-md z-50 md:hidden mobile-menu-slide">
        <div className="flex justify-end p-4">
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X />
          </Button>
        </div>
        <nav className="px-6 py-4">
          <ul className="space-y-4">
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`block py-2 text-lg transition-colors ${
                    location.pathname === link.path
                      ? 'text-primary font-semibold'
                      : 'text-foreground hover:text-primary'
                  }`}
                  onClick={onClose}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
