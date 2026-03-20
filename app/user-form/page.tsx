'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMutation, useQuery } from '@apollo/client/react';
import { CREATE_USER, GET_USER, UPDATE_USER } from '../gql/querys';
import { CreateUserType, UpdateUserType } from '../gql/graphql';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from "zod";
import Input from '../input/input';

const schema = z.object({
  name: z.string().min(3),
  surname: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(10),
  street: z.string().min(3),
  city: z.string().min(3),
  state: z.string().min(3),
  zip: z.string().min(3),
  number: z.string().min(3),
});

type FormData = z.infer<typeof schema>;

function UserFormContent() {
  const router = useRouter();

  const searchParams = useSearchParams();

  const action = searchParams.get('action');
  const id = searchParams.get('id');
  const type = searchParams.get('type');
  const [createUser] = useMutation(CREATE_USER);
  const [updateUser] = useMutation(UPDATE_USER);

  const { data } = useQuery(GET_USER, {
    variables: { id: id ?? '' },
    skip: !id,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    values: data?.user,
    resolver: zodResolver(schema),
  });


  const onSubmit = async (data: FormData) => {
    if (action === 'create') {
      await createUser({ variables: { input: data as CreateUserType } })
    } else {
      await updateUser({ variables: { input: { id: id ?? '', ...data as Omit<UpdateUserType, 'id'> } } });
    }
    router.push(`/${type}`);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">
          {action === 'create' ? 'Create User' : 'Update User'}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              id="name"
              label={'name'}
              type="text"
              register={register}
              error={errors.name}
              autoComplete="name"
            />
            <Input
              id="surname"
              label={'surname'}
              type="text"
              register={register}
              error={errors.surname}
              autoComplete="surname"
            />
            <Input
              id="email"
              label={'email'}
              type="email"
              register={register}
              error={errors.email}
              autoComplete="email"
            />
            <Input
              id="phone"
              label={'phone'}
              type="tel"
              register={register}
              error={errors.phone}
              autoComplete="phone"
            />
            <Input
              id="street"
              label={'street'}
              type="text"
              register={register}
              error={errors.street}
              autoComplete="street"
            />
            <Input
              id="city"
              label={'city'}
              type="text"
              register={register}
              error={errors.city}
              autoComplete="city"
            />
            <Input
              id="state"
              label={'state'}
              type="text"
              register={register}
              error={errors.state}
              autoComplete="state"
            />
            <Input
              id="number"
              label={'number'}
              type="text"
              register={register}
              error={errors.number}
              autoComplete="number"
            />
            <Input
              id="zip"
              label={'zip'}
              type="text"
              register={register}
              error={errors.zip}
              autoComplete="zip"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              {action === 'create' ? 'Create' : 'Update'}
            </button>
            <button
              type="button"
              onClick={() => router.push(`/${type}`)}
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function UserForm() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UserFormContent />
    </Suspense>
  );
}