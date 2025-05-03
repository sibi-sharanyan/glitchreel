import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { getDuration } from "@/utils/common";
import LoadingIndicator from "./LoadingIndicator";
import { supabase } from "@/main";
import UpgradeNotification from "./UpgradeNotification";
import { useAuth } from "./AuthProvider";

export default function RecordingsTable() {
  const { user } = useAuth();

  const isOnFreePlan = user?.user_metadata?.subscribed_plan === "free_forever";

  const { isLoading, data } = useQuery({
    queryKey: ["recordings"],
    queryFn: async () => {
      const { data } = await supabase.from("recordings").select("*");

      return data?.sort((a, b) => {
        return (
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
      });
    },
  });

  const navigate = useNavigate();

  if (isLoading) {
    return <LoadingIndicator />;
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 w-10/12">
        <div className="text-2xl font-semibold">No recordings yet!</div>

        <div className="text-gray-400 text-sm w-96 text-center">
          Please head over to the integration guide to integrate the GlitchReel
          widget with your app to start recieving recordings.
        </div>

        <Link to="/integrate" className="text-blue-500 underline">
          Integrate now!
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-4 w-10/12">
      {isOnFreePlan && <UpgradeNotification />}

      <div className="mt-7 text-xl font-semibold">Recordings</div>

      <ScrollArea
        className="rounded-md border shadow-lg"
        style={{
          height: "calc(100vh - 100px)",
        }}
      >
        <Table className="bg-white border">
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Browser</TableHead>
              <TableHead>OS</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Window Size</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Created At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data?.map((rec) => (
              <TableRow
                className="cursor-pointer"
                onClick={() => {
                  navigate(`/recordings/${rec.id}`);
                }}
              >
                <TableCell className="">
                  {rec.user_name || "anonymous"}
                </TableCell>
                <TableCell className="">{rec.browser}</TableCell>
                <TableCell className="">{rec.os}</TableCell>
                <TableCell className="">{rec.country}</TableCell>
                <TableCell className="">{rec.window_size}</TableCell>
                <TableCell className="">{getDuration(rec.duration)}</TableCell>
                <TableCell>
                  {dayjs(rec.created_at).format("MMMM D YYYY, h:mm A")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
}
