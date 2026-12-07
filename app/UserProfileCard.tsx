type UserProfileCardProps = {
  name: string;
  role: string;
  city: string;
  email: string;
};

export default function UserProfileCard({
  name,
  role,
  city,
  email,
}: UserProfileCardProps) {
  return (
    <div className="w-full max-w-sm rounded-lg bg-white p-6 text-center shadow-md">
      <div className="mx-auto mb-4 flex size-20 items-center justify-center rounded-full bg-gray-200 text-2xl font-bold text-gray-700">
        АК
      </div>
      <h2 className="text-xl font-bold text-gray-900">{name}</h2>
      <p className="mt-1 text-gray-600">{role}</p>
      <p className="mt-4 text-gray-700">Город: {city}</p>
      <a
        className="mt-2 block text-blue-600 hover:underline"
        href={`mailto:${email}`}
      >
        {email}
      </a>
    </div>
  );
}
