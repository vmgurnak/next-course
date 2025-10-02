import type { Metadata } from 'next';
import { Profile } from './Profile';

type Params = { username: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { username } = await params;

  return {
    title: `Twitter name: ${username} - X App`,
  };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { username } = await params;
  return (
    <>
      <Profile />
      <h2>Dynamic Params Server Component: u/{username}</h2>
    </>
  );
}
