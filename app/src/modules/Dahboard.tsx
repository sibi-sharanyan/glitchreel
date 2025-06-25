import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, User } from "lucide-react";
import Navbar from "./Navbar";
import { Button } from "@/components/ui/button";
import { supabase } from "@/main";
import { useAuth } from "./AuthProvider";

function Dashboard({ Component }: { Component: React.ComponentType }) {
  const { user } = useAuth();

  return (
    <div className="bg-gray-50 flex space-x-10">
      <Navbar />
      <Component />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            className="absolute top-4 right-4 outline-none"
            variant={"ghost"}
          >
            <Avatar>
              <AvatarFallback className="bg-blue-200">
                {user?.email && user?.email[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {/* <DropdownMenuItem>
                        <User className="mr-2 h-4 w-4" />
                        <span>Account</span>
                    </DropdownMenuItem> */}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              supabase.auth.signOut();
            }}
          >
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default Dashboard;
