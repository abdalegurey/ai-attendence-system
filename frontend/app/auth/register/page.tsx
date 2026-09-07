"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Mail, Lock, User } from "lucide-react";

import { useRegister } from "@/lib/hooks/useRegister";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const registerSchema = z.object({
  email: z.string().email({ message: "Invalid email format" }).trim().toLowerCase(),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .max(100)
    .regex(/[A-Z]/, { message: "One uppercase letter required" })
    .regex(/[a-z]/, { message: "One lowercase letter required" })
    .regex(/[0-9]/, { message: "One number required" }),
  name: z.string().min(1, { message: "Name is required" }).trim(),

   phone: z.string()
    .trim()
    .regex(/^\+?[0-9]{7,15}$/, "Invalid phone number")
});

type RegisterFormValues = z.infer<typeof registerSchema>;

const Page = () => {
  const router = useRouter();
  const { mutate: register, isPending } = useRegister();


  const data= useRegister()
    console.log("register",data)

  const {
    register: formRegister,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",

      phone:"",
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    register(data, {
      onSuccess: () => {
        toast.success("Account created successfully", {
          description: "Check your email to verify your account",
        });
        router.push("/auth/login");
      },
      onError: (error: any) => {
        toast.error("Registration failed", {
          description: error?.message || "Try again",
        });
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Create Account
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Name */}
            <div>
              <label className="text-sm font-medium">Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  className="pl-9"
                  placeholder="Your name"
                  {...formRegister("name")}
                />
              </div>
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  className="pl-9"
                  placeholder="you@example.com"
                  {...formRegister("email")}
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}

              {/* {register. && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )} */}
            </div>

             {/* Email */}
            <div>
              <label className="text-sm font-medium">Phone</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
             
                  {...formRegister("phone")}
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  type="password"
                  className="pl-9"
                  placeholder="********"
                  {...formRegister("password")}
                />
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Button */}
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Register
            </Button>

            {/* Link */}
            <p className="text-sm text-center text-muted-foreground">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-primary font-medium">
                Login
              </Link>
            </p>

          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Page;