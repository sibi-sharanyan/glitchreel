import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Logo from "../assets/logo.svg";
import BugFixing from "../assets/bug-fixing.svg";

import React from "react";
import { RefreshCcw } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/main";

export default function LoginPage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isLinkSent, setIsLinkSent] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const { toast } = useToast();

  return (
    <div className="flex justify-center items-center h-screen w-screen bg-gray-100">
      <div className="flex flex-col items-center space-y-10 bg-white max-w-screen-md h-96 pb-10 shadow-2xl rounded-md">
        <div className="h-2/5 flex items-end ">
          <img src={Logo} className="w-44 ml-6" />
        </div>

        <div className="h-3/5 flex w-full items-center flex-col justify-start">
          <div className="w-[600px] px-10">
            <Label htmlFor="email">Email</Label>
            <div className="flex flex-col space-y-2 items-center">
              <Input
                type="email"
                id="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />

              <div className="text-xs text-gray-400 text-center">
                We will send you a link via email to sign in to your account.
              </div>
            </div>
          </div>

          <Button
            className="mt-12"
            disabled={isLoading || isLinkSent}
            onClick={async () => {
              if (!email) {
                toast({
                  title: "Email is required",
                  description: "Please enter your email",
                  variant: "destructive",
                });
                return;
              }

              setIsLoading(true);
              const { data, error } = await supabase.auth.signInWithOtp({
                email: email,
                options: {
                  shouldCreateUser: true,
                  emailRedirectTo: window.location.origin,
                  data: {
                    is_subscription_active: true,
                    subscribed_plan: "free_forever",
                  },
                },
              });
              setIsLoading(false);

              if (error) {
                toast({
                  title: "We couldn't send the email",
                  description: "Please try again later",
                  variant: "destructive",
                });
              } else {
                setIsLinkSent(true);
                toast({
                  title: "Email sent",
                  description:
                    "Please use the link sent to your email to sign in",
                });
              }
            }}
          >
            {isLoading && <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />}

            {isLinkSent ? "Link sent!" : "Send link"}
          </Button>
        </div>
      </div>
    </div>
  );
}
