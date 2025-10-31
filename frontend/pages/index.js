import Image from 'next/image'
export default function Home() {
  return (
    <div className="min-h-screen bg-white text-blue-900">
      <header className="p-6 flex items-center">
        <Image src="/logo.png" alt="KitaClick Logo" width={120} height={40} />
      </header>
      <main className="text-center mt-20">
        <h1 className="text-5xl font-bold">KitaClick</h1>
        <p className="mt-4 text-xl">Empowering Filipinos to Earn Anywhere</p>
        <button className="mt-6 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600">
          Get Started
        </button>
      </main>
    </div>
  )
}
