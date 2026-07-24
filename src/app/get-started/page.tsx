'use client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FaGoogle } from "react-icons/fa";
import React from 'react'
import { signIn } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { toast } from 'sonner';

const Signin = () => {
    const handleGoogleSignIn = async () => {
        try {
            await signIn("google", { redirectTo: "/dashboard" });
            redirect('/dashboard')
        } catch (error) {
            toast.error("There was some error on our side please try again later")
            console.error("Error during Google sign-in:", error);
        }
    };
    return (
        <div className="absolute flex justify-center items-center inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1.5px)] [background-size:16px_16px]">
            <Card className="w-full max-w-md shadow-md relative overflow-hidden">
                <CardHeader className="space-y-1 text-center">
                    <CardTitle className="text-2xl font-semibold">Get started with <span className='text-primary'>Replizz AI</span></CardTitle>
                    <CardDescription>Sign up or log in to start your journey today.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 flex justify-center">
                    <Button onClick={handleGoogleSignIn} className="w-[80%]">
                        <FaGoogle className='mr-2 h-4 w-4' />
                        Continue with Google
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}

export default Signin