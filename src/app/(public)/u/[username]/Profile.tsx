'use client';

import { useParams } from 'next/navigation';

export function Profile() {
  const params = useParams<{ username: string }>();

  return <h2>Dynamic Params Client Component: u/{params.username}</h2>;
}
