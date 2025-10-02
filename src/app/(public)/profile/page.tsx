import type { Metadata } from 'next';
import { Profile } from './Profile';

export const metadata: Metadata = {
  title: 'Profile - X App',
};

export default function ProfilePage() {
  return <Profile />;
}
