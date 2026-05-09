import { authMiddleware, loggerMiddleware } from "#/middleware";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/posts")({
  server: {
    middleware: [loggerMiddleware],
    // Use a function that returns createHandlers for advanced method level control
    handlers: ({ createHandlers }) =>
      createHandlers({
        GET: async () => {
          return Response.json({
            message: "Everyone can read this public post!",
          });
        },

        POST: {
          // The middleware array now only protects the POST method
          middleware: [authMiddleware],
          handler: async ({ request, context }) => {
            const body = await request.json();
            const userId = context.userId;
            return Response.json({
              message: `User with the id ${userId} created a post on their profile: ${body.title}`,
            });
          },
        },
      }),
  },
});