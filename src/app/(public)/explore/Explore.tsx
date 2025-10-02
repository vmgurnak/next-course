'use client';

import { useSearchParams } from 'next/navigation';

export function Explore() {
  // SHOW SERVER OPTION
  const searchParams = useSearchParams();
  const tag = searchParams.get('tag');
  const curs = searchParams.get('curs');

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Query parameters:
        <p>{!!tag && `tag:${tag}`}</p>
        <p>{!!curs && `curs:${curs}`}</p>
      </h1>
    </div>
  );
}
