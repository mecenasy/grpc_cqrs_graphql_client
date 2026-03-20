'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaTrash, FaEdit, FaInfo } from 'react-icons/fa';
import { useMutation, useQuery } from '@apollo/client/react';
import { DELETE_USER, GET_DATA, SEARCH_DATA } from '../gql/querys';



export default function GraphqlPage() {
  // const { data } = useQuery(GET_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const { data } = useQuery(SEARCH_DATA, {
    variables: { query: searchTerm }
  });
  const [deleteUser] = useMutation(DELETE_USER, {
    refetchQueries: [{ query: GET_DATA }]
  });

  const removeUser = async (id: string, email: string, phone: string) => {
    const { data } = await deleteUser({
      variables: {
        id,
        email,
        phone
      }
    });
    console.log(data?.deleteUser.id)
    return data?.deleteUser.id
  }
  const users = data?.queryUsers

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">GraphQL User Management</h1>
          <div className="mt-4 flex gap-3 justify-end">
            <Link href={'/user-form?action=create&type=graphql'}>
              <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                Create User
              </button>
            </Link>
            <Link href="/">
              <button className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
                Back to Home
              </button>
            </Link>
          </div>
        </div>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left">ID</th>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Surname</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Phone</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users?.map((user) => (
                  <tr key={user.id} className="border-t">
                    <td className="px-4 py-2">{user.id}</td>
                    <td className="px-4 py-2">{user.name}</td>
                    <td className="px-4 py-2">{user.surname}</td>
                    <td className="px-4 py-2">{user.email}</td>
                    <td className="px-4 py-2">{user.phone}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <Link href={`/user-details?id=${user.id}&type=graphql`}>
                        <button className="text-blue-500 hover:text-blue-700">
                          <FaInfo />
                        </button>
                      </Link>
                      <Link href={`/user-form?action=update&id=${user.id}&type=graphql`}>
                        <button className="text-yellow-500 hover:text-yellow-700">
                          <FaEdit />
                        </button>
                      </Link>
                      <button
                        onClick={() => removeUser(user.id, user.email, user.phone)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}