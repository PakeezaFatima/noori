import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-yellow-50 to-white text-center px-6">
      
      {/* City Banner */}
      <div className="relative w-full max-w-3xl h-64 mb-8">
        <Image
          src="/sargodha-banner.jpg" // apni image public/sargodha-banner.jpg me daalna
          alt="City Sargodha"
          fill
          className="object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Title */}
      <h1 className="text-4xl font-extrabold text-yellow-800 mb-4">
        Welcome to Sargodha City
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-700 max-w-2xl mb-8">
        Known as the "City of Eagles", Sargodha is one of the most vibrant cities in Pakistan. 
        Famous for its citrus orchards, rich culture, and warm hospitality. 
        Explore the beauty and history of Sargodha with us!
      </p>

      {/* CTA Button */}
      <a
        href="#explore"
        className="px-6 py-3 bg-yellow-600 text-white rounded-full shadow-md hover:bg-yellow-700 transition"
      >
        Explore More
      </a>
    </main>
  );
}
