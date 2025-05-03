import { Button } from "@/components/ui/button";
import { Code2, Video } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import LogoOnly from "../assets/logoonly.svg";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentRoute = location.pathname;

  // Function to check if the path is the current route and apply a specific style
  const isActive = (path) =>
    currentRoute === path ? "bg-purple-700 text-white" : "";

  return (
    <div className="h-screen bg-white w-24 py-5 flex flex-col rounded-2xl shadow">
      <div className="h-full flex flex-col justify-between">
        <div className="flex flex-col">
          <div className="flex items-center ml-7">
            <img src={LogoOnly} className="w-10" />
          </div>

          <div className="border bg-gray-400 my-7 mx-2"></div>

          <div className="flex flex-col space-y-10 pl-7">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                navigate("/");
              }}
              className={isActive("/")}
            >
              <Video size={24} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                navigate("/integrate");
              }}
              className={isActive("/integrate")}
            >
              <Code2 size={24} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
