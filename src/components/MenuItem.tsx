import Link from 'next/link';
import type { IMenuItem } from './menu.data';

interface Props {
  menuItem: IMenuItem;
  isActive: boolean;
  colorText?: 'black' | 'white';
}

export function MenuItem({ menuItem, isActive, colorText }: Props) {
  return (
    <Link
      className={
        colorText === 'black'
          ? isActive
            ? 'text-black'
            : 'text-gray-500'
          : isActive
          ? 'text-white'
          : 'text-gray-400'
      }
      href={menuItem.href}
    >
      {menuItem.name}
    </Link>
  );
}
