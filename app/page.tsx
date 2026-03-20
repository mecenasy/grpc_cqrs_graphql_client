import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Choose API Type</h1>
        <div className="flex gap-4">
          <Link href="/grpc">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              GRPC
            </button>
          </Link>
          <Link href="/graphql">
            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
              GraphQL
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

