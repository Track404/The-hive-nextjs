import Image from 'next/image';

export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">HomePage</h1>
      <p className="mt-4 text-gray-600">Welcome to our Next.js app 🚀</p>
      <div className="relative w-0 h-0 border-l-15 border-r-15 border-b-26 border-l-transparent border-r-transparent border-b-white" />
      <Image
        src="/window.svg"
        alt="Next.js Logo"
        width={300}
        height={300}
      ></Image>
    </main>
  );
}
