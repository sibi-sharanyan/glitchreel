import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Logo from "../assets/logo.svg";
import BugFixing from "../assets/bug-fixing.svg";

import React from "react";
import { RefreshCcw } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/main";

export default function AppSumoAdminLoginPage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isLinkSent, setIsLinkSent] = React.useState(false);

  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  const { toast } = useToast();

  return (
    <div className="flex justify-center items-center h-screen w-screen bg-gray-100">

      <div className="flex flex-col items-center space-y-10 bg-white max-w-screen-md py-10 shadow-2xl rounded-md">

        <div className=" flex items-end ">
          <img src={Logo} className="w-44 ml-6" />
        </div>

        <div className="h-3/5 flex w-full items-center flex-col justify-start">

          <div className="flex flex-col space-y-10">
            <div className="w-[600px] px-10">
              <Label htmlFor="email">Username</Label>
              <div className="flex flex-col space-y-2 items-start">
                <Input
                  type="text"
                  id="email"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                  }}
                />
              </div>
            </div>

            <div className="w-[600px] px-10">
              <Label htmlFor="password">Password</Label>
              <div className="flex flex-col space-y-2 items-start">
                <Input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                />
              </div>
            </div>

          </div>

          <Button
            className="mt-12"
            disabled={isLoading || isLinkSent}
            onClick={async () => {

              if (!username || !password) {
                toast({
                  title: "Username or password is required",
                  description: "Please enter your email",
                  variant: "destructive",
                });
                return;
              }

              setIsLoading(true);

              const { data, error } = await supabase.functions.invoke('basic/admin', {
                body: {
                  username: username,
                  password: password,
                  emailRedirectTo: window.location.origin,
                },
                method: "POST",
              })

              if (error) {
                toast({
                  title: "Invalid username or password",
                  description: "Please try again later",
                  variant: "destructive",
                });
              } else {

                window.location.href = data.link;

                // toast({
                //   title: "Email sent",
                //   description: "Please use the link sent to your email to sign in",
                // });
              }
            }}
          >
            {isLoading && <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />}

            Login
          </Button>
        </div>
      </div>
    </div>
  );
}
