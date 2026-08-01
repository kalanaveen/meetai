"use client";

import Link from 'next/link';
import { useRouter } from "next/navigation";
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'; // or 'zod/v4';
import { OctagonAlertIcon } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';

import { authClient } from '@/lib/auth-client';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle } from '@/components/ui/alert';
import {
    Field,
    FieldError,
    FieldLabel,
} from "@/components/ui/field";


const formSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .trim()
    .toLowerCase()
    .email({ message: "Invalid email address format" }),
  password: z
    .string()
    .min(1, { message: "Password is required" }) // Only validate that it is not 
});

const SignInView = () => {
    const router = useRouter();
    const[error , setError] = useState<string | null>(null);
    const[pending,setPending] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: ""
        },
    });

    const onSubmit = (data:z.infer<typeof formSchema>) =>{
        setError(null);
        setPending(true);
         authClient.signIn.email(
            {
                email:data.email,
                password:data.password,
            },
            {
                onSuccess:()=>{
                    router.push("/");
                },
                onError:({error})=>{
                    setError(error.message)
                    setPending(false);
                }
            }
        );

    }

    return (
        <div className="flex flex-col gap-6">
            <Card className="overflow-hidden p-0">
                <CardContent className="grid md:grid-cols-2 p-0">
                  
                        <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 md:p-8">
                            <div className="flex flex-col gap-6">
                                <div className="flex flex-col items-center text-center">
                                    <h1 className="text-2xl font-bold">
                                        Welcome Back
                                    </h1>
                                    <p className="text-muted-foreground text-balance">
                                        Login To Your Account
                                    </p>
                                </div>
                                <div className="grid gap-3">

                                    {/* Email Input Field */}
                                    <Controller
                                        control={form.control}
                                        name="email"
                                        render={({ field, fieldState }) => (
                                            <Field data-invalid={!!fieldState.error} className="group data-[invalid=true]:text-destructive">
                                                <FieldLabel>Email Address</FieldLabel>
                                                <Input
                                                    type="email"
                                                    placeholder="you@example.com"
                                                    aria-invalid={!!fieldState.error} // Good for accessibility readers
                                                    {...field}
                                                />
                                                <FieldError>{fieldState.error?.message}</FieldError>
                                            </Field>
                                        )}
                                    />


                                    {/* Password Input Field */}
                                    <Controller
                                        control={form.control}
                                        name="password"
                                        render={({ field, fieldState }) => (
                                            // Pass standard HTML structure instead of a custom invalid prop
                                            <Field data-invalid={!!fieldState.error} className="group data-[invalid=true]:text-destructive">
                                                <FieldLabel>Password</FieldLabel>
                                                <Input
                                                    type="password"
                                                    placeholder="••••••••"
                                                    aria-invalid={!!fieldState.error} // Good for accessibility readers
                                                    {...field}
                                                />
                                                <FieldError>{fieldState.error?.message}</FieldError>
                                            </Field>
                                        )}
                                    />

                                </div>
                                {!!error && (
                                    <Alert className="bg-destructive/10 border-none">
                                        <OctagonAlertIcon className="h-4 w-4 text-destructive!" />
                                        <AlertTitle>{error}</AlertTitle>
                                    </Alert>
                                )}
                                <Button type="submit" className="w-full" disabled={pending}>
                                    Sign In
                                </Button>
                                <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                                    <span className="bg-card text-muted-foreground relative z-10 px-2">or continue with</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <Button variant="outline" type="button" className="w-full">
                                        Google
                                    </Button>
                                    <Button variant="outline" type="button" className="w-full">
                                        Github
                                    </Button>
                                </div>
                                <div className="text-center text-sm">
                                    Don&apos;t Have An Account <Link href="/sign-up" className="underline underline-offset-4">Sign Up</Link>
                                </div>
                            </div>
                        </form>
                
                    <div className="bg-radial from-green-700 to-green-900 relative hidden md:flex flex-col gap-y-4 justify-center items-center">
                        <img src="/logo.svg" alt="logo" className="h-23 w-23" />
                        <p className="text-2xl font-semibold text-white">Meet.AI</p>
                    </div>
                </CardContent>
            </Card>

            <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
                By Clicking Continue, You Agree To Our <a href='#'>Terms Of Service</a> and<a href='#'> Privacy Policy</a>
            </div>
        </div>
    )
}

export default SignInView;