import React from 'react';
import { useParams, Link } from 'react-router-dom';

const OrderSuccessPage = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-8 rounded-lg">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold mb-4">Order Successful!</h1>
          <p className="text-lg mb-6">
            Thank you for your purchase. Your order #{id} has been placed
            successfully.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={`/order/${id}`}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
            >
              View Order Details
            </Link>
            <Link
              to="/"
              className="bg-gray-600 text-white px-6 py-3 rounded-md hover:bg-gray-700"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
