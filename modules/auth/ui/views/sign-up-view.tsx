"use client";

import Link from 'next/link';
import { useRouter } from "next/navigation";
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'; 
import { OctagonAlertIcon } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';

import { authClient } from '@/lib/auth-client';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Field, FieldLabel, FieldError } from "@/components/ui/field";

// Added name validation alongside password complexity criteria
const signUpSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .trim(),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .trim()
    .toLowerCase()
    .email({ message: "Invalid email address format" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .max(100, { message: "Password cannot exceed 100 characters" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^A-Za-z0-9]/, { message: "Password must contain at least one special character" }),
  confirmPassword: z
    .string()
    .min(1, { message: "Please confirm your password" })
}).superRefine(({ confirmPassword, password }, ctx) => {
  if (confirmPassword !== password) {
    ctx.addIssue({
      code: "custom",
      message: "The passwords do not match",
      path: ["confirmPassword"]
    });
  }
});

const SignUpView = () => {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [pending, setPending] = useState(false);

    const form = useForm<z.infer<typeof signUpSchema>>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        },
    });

    const onSubmit = (data: z.infer<typeof signUpSchema>) => {
        setError(null);
        setPending(true);
        
        authClient.signUp.email(
            {
                email: data.email,
                password: data.password,
                name: data.name, // Forwards user data directly instead of generating email fallback names
            },
            {
                onSuccess: () => {
                    router.push("/");
                },
                onError: ({ error }) => {
                    setError(error.message);
                    setPending(false);
                }
            }
        );
    };

    return (
        <div className="flex flex-col gap-6">
            <Card className="overflow-hidden p-0">
                <CardContent className="grid md:grid-cols-2 p-0">
                    
                    <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 md:p-8">
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col items-center text-center">
                                <h1 className="text-2xl font-bold">
                                    Create An Account
                                </h1>
                                <p className="text-muted-foreground text-balance">
                                    Get started with your Meet.AI profile
                                </p>
                            </div>
                            
                            <div className="grid gap-3">
                                {/* Name Input Field */}
                                <Controller
                                    control={form.control}
                                    name="name"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={!!fieldState.error} className="group data-[invalid=true]:text-destructive">
                                            <FieldLabel>Full Name</FieldLabel>
                                            <Input
                                                type="text"
                                                placeholder="John Doe"
                                                aria-invalid={!!fieldState.error}
                                                {...field}
                                            />
                                            <FieldError>{fieldState.error?.message}</FieldError>
                                        </Field>
                                    )}
                                />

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
                                                aria-invalid={!!fieldState.error}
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
                                        <Field data-invalid={!!fieldState.error} className="group data-[invalid=true]:text-destructive">
                                            <FieldLabel>Password</FieldLabel>
                                            <Input
                                                type="password"
                                                placeholder="••••••••"
                                                aria-invalid={!!fieldState.error}
                                                {...field}
                                            />
                                            <FieldError>{fieldState.error?.message}</FieldError>
                                        </Field>
                                    )}
                                />

                                {/* Confirm Password Input Field */}
                                <Controller
                                    control={form.control}
                                    name="confirmPassword"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={!!fieldState.error} className="group data-[invalid=true]:text-destructive">
                                            <FieldLabel>Confirm Password</FieldLabel>
                                            <Input
                                                type="password"
                                                placeholder="••••••••"
                                                aria-invalid={!!fieldState.error}
                                                {...field}
                                            />
                                            <FieldError>{fieldState.error?.message}</FieldError>
                                        </Field>
                                    )}
                                />
                            </div>

                            {!!error && (
                                <Alert className="bg-destructive/10 border-none">
                                    <OctagonAlertIcon className="h-4 w-4 text-destructive" />
                                    <AlertTitle>{error}</AlertTitle>
                                </Alert>
                            )}

                            <Button type="submit" className="w-full" disabled={pending}>
                                Sign Up
                            </Button>

                            <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                                <span className="bg-card text-muted-foreground relative z-10 px-2">or register with</span>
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
                                Already Have An Account? <Link href="/sign-in" className="underline underline-offset-4">Sign In</Link>
                            </div>
                        </div>
                    </form>
                     <div className="bg-radial from-green-700 to-green-900 relative hidden md:flex flex-col gap-y-4 justify-center items-center">
                        <img src="/logo.svg" alt="logo" className="h-23 w-23" />
                        <p className="text-2xl font-semibold text-white">Meet.AI</p>
                    </div>
 </CardContent>
            </Card>
            </div>
    )};
    export default SignUpView;