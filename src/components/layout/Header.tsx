import Link from 'next/link';
import { BedDouble, Globe } from 'lucide-react';
import PropertySearch from '@/components/properties/PropertySearch';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '../ui/separator';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="container mx-auto flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary">
          <BedDouble className="h-8 w-8" />
          <span className="hidden text-2xl font-bold md:block">
            airbnb
          </span>
        </Link>

        <div className="flex-1 md:px-12">
          <PropertySearch />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" className="hidden rounded-full font-semibold md:flex">
            <Link href="/create-listing">
              Become a host
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="hidden rounded-full md:flex">
            <Globe className="h-5 w-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex h-12 items-center gap-3 rounded-full"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  aria-hidden="true"
                  role="presentation"
                  focusable="false"
                  className="h-5 w-5 fill-current"
                >
                  <path d="M16 .7C7.56.7.7 7.56.7 16S7.56 31.3 16 31.3 31.3 24.44 31.3 16 24.44.7 16 .7zM16 28.84A12.84 12.84 0 1 1 28.84 16 12.86 12.86 0 0 1 16 28.84zM24.4 20.08c-.59-1.14-1.3-2.2-2.13-3.18-.83-.98-1.78-1.87-2.82-2.6-1.04-.73-2.18-1.28-3.4-1.62V11.4c.55-.32.9-1.03.9-1.82a2.18 2.18 0 0 0-4.36 0c0 .79.35 1.5.9 1.82v1.28c-1.22.34-2.36.89-3.4 1.62-1.04.73-1.99 1.62-2.82 2.6-.83.98-1.54 2.04-2.13 3.18H24.4z"></path>
                </svg>
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" alt="User avatar" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuItem className="font-semibold">Sign up</DropdownMenuItem>
              <DropdownMenuItem>Log in</DropdownMenuItem>
              <Separator />
              <DropdownMenuItem>
                <Link href="/create-listing">
                  Become a host
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Help</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
