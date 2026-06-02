import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-5xl font-bold text-gray-900 mb-4">404</div>
        <div className="text-gray-500 mb-6">Page not found</div>
        <Link href="/" className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
