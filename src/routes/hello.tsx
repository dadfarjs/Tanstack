import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/hello")({
  // This is an example of how to add a server handler to a route. You can uncomment the code below to enable the POST handler for this route.
  // server: {
  //   handlers: {
  //     POST: async ({ request }) => {
  //       console.log("Someone hit our public API!");
  //       const body = await request.json();
  //       return Response.json({
  //         message: `Hello from the server! You said: ${body.name}`,
  //         headers: {
  //           "Content-Type": "application/json",
  //           "Access-Control-Allow-Origin": "*",
  //         },
  //       });
  //     },
  //   },
  // },
  component: HelloComponent,
});

function HelloComponent() {
  const [reply, setReply] = useState<string | null>(null);
  return (
    <main className="p-10">
      <button
        className="bg-blue-500 text-white p-2 rounded"
        onClick={() => {
          fetch("/hello", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: "Hello from the client!" }),
          })
            .then((response) => response.json())
            .then((data) => setReply(data.message));
        }}
      >
        Say Hello {reply && `- ${reply}`}
      </button>
    </main>
  );
}
