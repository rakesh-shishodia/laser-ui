


import Link from "next/link";

function getRandomOrderId() {
  // Generate a simple random order ID placeholder
  return (
    "ORD-" +
    Math.random().toString(36).substring(2, 8).toUpperCase()
  );
}

export default function ConfirmPage() {
  const orderId = getRandomOrderId();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-semibold mb-4 text-green-600">Thank you for your order!</h1>
        <p className="mb-2 text-gray-700">
          Your order has been successfully placed.
        </p>
        <div className="mt-4 mb-6">
          <span className="text-gray-500">Order ID:</span>
          <span className="ml-2 font-mono font-bold text-blue-700">{orderId}</span>
        </div>
        <Link href="/">
          <a className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded transition-colors duration-150">
            Back to Home
          </a>
        </Link>
      </div>
    </div>
  );
}