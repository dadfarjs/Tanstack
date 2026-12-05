import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/hello")({
  server: {
    handlers: {
      GET: () => {
        console.log("Someone hit our public API!");
        return Response.json({
          message: "Hello from the server!",
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        });
      },
      POST: async ({ request }) => {
        console.log("Someone hit our public API!");
        const body = await request.json();
        return Response.json({
          message: `Hello from the server! You said: ${body.name}`,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        });
      },
    },
  },
});
