import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import SignInView from '@/modules/auth/ui/views/sign-in-view';

const Page = async() => {
  const session = await auth.api.getSession({
    headers:await headers()
  });
  
  if (!!session) {
    redirect("/");
  }
  
  return (
    // The fallback can be a loading spinner, skeleton, or left empty
    <Suspense fallback={<div className="text-sm text-muted-foreground text-center p-8">Loading form...</div>}>
       <SignInView />
    </Suspense>
  );
};

export default Page;
