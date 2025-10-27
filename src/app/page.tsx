import React from 'react'
import { Button } from '@/components/ui/button'
import prisma from '@/lib/db';

const page = async() => {
  const users = await prisma.user.findMany();
  return (
    <>
      {users.map((user:any) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </>
  )
}

export default page