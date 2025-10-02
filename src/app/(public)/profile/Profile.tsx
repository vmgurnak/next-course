import dynamic from 'next/dynamic';

const DynamicProfileButton = dynamic(() =>
  import('./ProfileButton').then((mod) => mod.ProfileButton)
);

// import { ProfileButton } from './ProfileButton';

export function Profile() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Profile</h1>

      <DynamicProfileButton />
      {/* <ProfileButton /> */}
    </div>
  );
}
