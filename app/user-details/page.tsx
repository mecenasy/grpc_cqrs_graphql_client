'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useQuery } from '@apollo/client/react';
import { GET_USER } from '../gql/querys';

function UserDetailsContent() {
  const router = useRouter();

  const searchParams = useSearchParams();

  const id = searchParams.get('id');
  const type = searchParams.get('type');

  const { data } = useQuery(GET_USER, {
    variables: { id: id ?? '' },
    skip: !id,
  });

  const user = data?.user

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 p-4">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold mb-6">User not found</h1>
          <button
            onClick={() => router.push(`/${type}`)}
            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">User Details</h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">ID</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.id}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Surname</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.surname}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.phone}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Street</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.street}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">City</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.city}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">State</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.state}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Zip</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.zip}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Number</label>
            <p className="mt-1 p-2 bg-gray-50 rounded-md">{user.number}</p>
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={() => router.push(`/${type}`)}
            className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default function UserDetails() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UserDetailsContent />
    </Suspense>
  );
}