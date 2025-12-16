export const metadata = {
  title: "My Portfolio",
  description: "Your portfolio description",
};

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white dark:bg-black px-4">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold">My Portfolio</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Next.js + React developer transitioning careers</p>
      </div>
    </main>
  );
}
