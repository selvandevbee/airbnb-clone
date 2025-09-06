'use client';

import { useState } from 'react';
import { Calendar as CalendarIcon, Minus, Plus, Search } from 'lucide-react';
import { DateRange } from 'react-day-picker';
import { addDays, format } from 'date-fns';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Separator } from '../ui/separator';

export default function PropertySearch() {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 5),
  });
  const [guests, setGuests] = useState({ adults: 1, children: 0 });

  return (
    <div className="flex h-16 w-full max-w-2xl mx-auto items-center rounded-full border shadow-md transition-shadow hover:shadow-lg">
      <div className="flex-1 pl-6 pr-2">
        <label htmlFor="location" className="text-xs font-bold block">Where</label>
        <input
          id="location"
          type="text"
          placeholder="Search destinations"
          className="w-full bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground"
        />
      </div>
      <Separator orientation="vertical" className="h-8" />
      <Popover>
        <PopoverTrigger asChild>
          <button className="flex-1 px-4 text-left">
            <span className="text-xs font-bold block">Check in / Check out</span>
            <span className="text-sm text-muted-foreground">
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, 'LLL dd')} - {format(date.to, 'LLL dd')}
                  </>
                ) : (
                  format(date.from, 'LLL dd, y')
                )
              ) : (
                'Add dates'
              )}
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="center">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
      <Separator orientation="vertical" className="h-8" />
      <Popover>
        <PopoverTrigger asChild>
          <button className="flex-1 px-4 text-left">
            <span className="text-xs font-bold block">Who</span>
            <span className="text-sm text-muted-foreground">
              {guests.adults + guests.children > 0
                ? `${guests.adults + guests.children} guests`
                : 'Add guests'}
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-4" align="center">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Adults</p>
                <p className="text-sm text-muted-foreground">Ages 13 or above</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(g => ({...g, adults: Math.max(1, g.adults-1)}))}>
                    <Minus className="h-4 w-4" />
                </Button>
                <span>{guests.adults}</span>
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(g => ({...g, adults: g.adults+1}))}>
                    <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-between">
            <div>
                <p className="font-semibold">Children</p>
                <p className="text-sm text-muted-foreground">Ages 2-12</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(g => ({...g, children: Math.max(0, g.children-1)}))}>
                    <Minus className="h-4 w-4" />
                </Button>
                <span>{guests.children}</span>
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(g => ({...g, children: g.children+1}))}>
                    <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
      <div className="pr-2">
        <Button size="icon" className="h-12 w-12 rounded-full">
          <Search className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
