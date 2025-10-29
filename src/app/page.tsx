import React from 'react'
import { Button } from '@/components/ui/button'
import prisma from '@/lib/db';
import { caller } from '@/trpc/server';
const page = async() => {
  const users = await caller.getUsers();
  return (
    <>
      {users.map((user:any) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </>
  )
}

export default page