'use client';

import { usePathname, useSelectedLayoutSegment } from 'next/navigation';
import { match } from 'path-to-regexp';
import { MENU } from './menu.data';
import { MenuItem } from './MenuItem';

export function Menu() {
  const pathname = usePathname();
  const segment = useSelectedLayoutSegment();

  console.log('pathname', pathname);
  console.log('segment', segment);

  return (
    <nav className="flex gap-6">
      {MENU.map((menuItem) => (
        <MenuItem
          key={menuItem.name}
          menuItem={menuItem}
          isActive={
            !!match(menuItem.href)(pathname) || menuItem.href === `/${segment}`
          }
          colorText="white"
        />
      ))}
    </nav>
  );
}
