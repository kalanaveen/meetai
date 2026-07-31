"use client";

import { authClient } from "@/lib/auth-client"; //import the auth client
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Home() {
  const {data: session} = authClient.useSession()


  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = () => {
    authClient.signUp.email({
      email, // user email address
      password, // user password -> min 8 characters by default
      name, // user display name
    }, {
      onRequest: () => {
        //show loading
        window.alert("request send");
      },
      onSuccess: () => {
        //redirect to the dashboard or sign in page
        window.alert("succefully signed up")
      },
      onError: () => {
        // display the error message
        window.alert("something went wrong");
      }
    })
  }

  if(session){
   return(
    <div className="flex flex-col p-4 gap-y-4">
       <p>logged in as {session.user.name}</p>
       <Button onClick={()=>authClient.signOut()}>Sign Out</Button>
    </div>
   )
  }

  return (
    <div className="p-4 flex flex-col gap-y-4">
      <Input placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
      <Input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Input placeholder="password" value={password} type="password" onChange={(e) => setPassword(e.target.value)} />

      <Button onClick={onSubmit}>Click</Button>

    </div>

  );
}
