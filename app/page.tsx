import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      {/* Header */}
      <header className="w-full flex justify-between items-center py-6 max-w-6xl">
        <h1 className="text-2xl font-bold text-white">CloudifyAI</h1>
        <div className="space-x-4">
          <Link href="/sign-in"><button className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 transition">Login</button></Link>
          <Link href="/sign-up"><button className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 transition font-semibold">Sign Up</button></Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center text-center mt-20 max-w-3xl">
        <h2 className="text-5xl font-extrabold leading-tight mb-6">
          Smarter Video Compression & Image Resizing
        </h2>
        <p className="text-lg text-gray-400 mb-8">
          Harness the power of Cloudinary AI to optimize videos and images instantly. Save bandwidth, reduce costs, and deliver lightning-fast experiences.
        </p>
        <Link href="/sign-up">
        <button className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 transition font-bold text-lg shadow-lg">
          Get Started
        </button>
        </Link>
      </main>

      {/* Features */}
      <section className="grid md:grid-cols-2 gap-10 mt-24 max-w-5xl">
        <div className="p-6 bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-3">AI-Powered Video Compression</h3>
          <p className="text-gray-400">
            Reduce video sizes without compromising quality. Stream faster with Cloudinary AI compression.
          </p>
        </div>
        <div className="p-6 bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-3">Smart Image Resizing</h3>
          <p className="text-gray-400">
            Automatically resize and optimize images for any device, resolution, and format.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-24 py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} CloudifyAI. Powered by Cloudinary.
      </footer>
    </div>
  )
}
