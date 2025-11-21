export default function Home() {
  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/3297593/pexels-photo-3297593.jpeg')`,
      }}
    >
      <div className="bg-white/70 backdrop-blur-md rounded-xl shadow-2xl p-10 max-w-2xl text-center">
        <h1 className="text-4xl font-bold drop-shadow">
          Dashflow
        </h1>
        <p className="text-lg text-gray-700">
          Your all-in-one dashboard for managing tasks, users, and workflows effortlessly.
        </p>
      </div>
    </div>
  );
}