import SignUpView from "@/modules/auth/ui/views/sign-up-view";
import { Suspense } from "react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";


const signup = async () => {

  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!!session) {
    redirect("/");
  }

  return (
    // The fallback can be a loading spinner, skeleton, or left empty
    <Suspense fallback={<div className="text-sm text-muted-foreground text-center p-8">Loading form...</div>}>
      <SignUpView />
    </Suspense>

  )
}

export default signup