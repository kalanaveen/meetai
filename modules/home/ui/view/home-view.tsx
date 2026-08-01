"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client"; //import the auth client
import { Button } from "@/components/ui/button";

const HomeView = () => {
     const router = useRouter();
     const { data: session } = authClient.useSession()

     if (!session) {
    return (
      <p>loading.....</p>
    )
  }
  return (
     <div className="flex flex-col p-4 gap-y-4">
      <p>logged in as {session.user.name}</p>
      <Button onClick={() => authClient.signOut({fetchOptions: {onSuccess: () => {
        // Handle successful sign-out
        router.push("/sign-in"); // Redirect to the sign-in page after sign-out
      }}})}>Sign Out</Button>
    </div>
  )
}

export default HomeView;