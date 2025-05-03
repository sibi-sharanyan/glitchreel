import { useMainStore } from "@/store";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CodeMirror from "@uiw/react-codemirror";
import { json } from "@codemirror/lang-json";
import { Button } from "@/components/ui/button";
import { XIcon } from "lucide-react";

const LabelValue = ({
  label,
  value,
}: {
  label: string;
  value: string | number | undefined;
}) => {
  return (
    <div className="flex w-full">
      <div className="border-b border-l w-1/2 pl-3 py-1.5">{label}:</div>
      <div className="border-b border-l w-1/2 break-all pl-3 py-1.5">
        {value}
      </div>
    </div>
  );
};

const Title = ({ header }: { header: string }) => {
  return (
    <div className="bg-gray-100 pl-3 py-2 font-semibold text-gray-600">
      {header}
    </div>
  );
};

const getFormattedJSON = (jsonString: string | undefined) => {
  if (!jsonString) {
    return "";
  }

  try {
    return JSON.stringify(JSON.parse(jsonString), null, 2);
  } catch (e) {
    return jsonString;
  }
};

export default function RequestInfoPanel({ open, setOpen }: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const { selectedRequest, setSelectedRequest } = useMainStore(
    (state) => state
  );

  return (
    <Sheet open={open} onOpenChange={() => {
      setOpen(false);
    }} >
      <SheetContent className="sm:max-w-4xl">
        <div className="text-sm bg-white overflow-auto h-full">
          <div className="flex">
            <Tabs defaultValue="headers" className="w-full">
              <TabsList>
                <TabsTrigger value="headers">Headers</TabsTrigger>
                <TabsTrigger value="request">Request</TabsTrigger>
                <TabsTrigger value="response">Response</TabsTrigger>
              </TabsList>
              <TabsContent value="headers">
                <div className="">
                  <Title header="General" />
                  <LabelValue label="Request URL" value={selectedRequest?.url} />
                  <LabelValue
                    label="Request Method"
                    value={selectedRequest?.method}
                  />
                  <LabelValue label="Status Code" value={selectedRequest?.status} />

                  <Title header="Response Headers" />
                  {selectedRequest?.responseHeaders &&
                    Object.entries(selectedRequest?.responseHeaders).map(
                      ([key, value]) => {
                        return <LabelValue key={key} label={key} value={value} />;
                      }
                    )}

                  <Title header="Request Headers" />
                  {selectedRequest?.requestHeaders &&
                    Object.entries(selectedRequest?.requestHeaders).map(
                      ([key, value]) => {
                        return <LabelValue key={key} label={key} value={value} />;
                      }
                    )}
                </div>
              </TabsContent>
              <TabsContent value="request">
                <CodeMirror
                  value={getFormattedJSON(selectedRequest?.requestBody)}
                  extensions={[json()]}
                  editable={false}
                />
              </TabsContent>
              <TabsContent value="response">
                <CodeMirror
                  value={getFormattedJSON(selectedRequest?.responseBody)}
                  extensions={[json()]}
                  editable={false}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </SheetContent>
    </Sheet>

  );
}
