import Cart from "./useReducer";
// import UserProfile``

const user = {
  name: "Адиля Курмашева",
  role: "Frontend-разработчик",
  city: "Бишкек",
  email: "adilya@example.com",
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-gray-100 p-8">
      <h1 className="mb-6 text-3xl font-bold">Профиль пользователя</h1>
      {/* // <UserProfileCard {...user} /> */}
      <Cart />
    </main>
  );
}