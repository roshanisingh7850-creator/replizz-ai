'use client'
import { Button } from '@/components/ui/button'
import { signOut } from 'next-auth/react'
import React from 'react'

type Props = {}

const Signout = (props: Props) => {
    return (
        <Button onClick={() => signOut()} variant={'ghost'}>Sign out</Button>
    )
}

export default Signout