import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/hello")({
	// 1. The Server API Endpoint
	server: {
		handlers: {
			POST: async ({ request }) => {
				const body = await request.json();
				return Response.json({ message: `Hello ${body.name}!` });
			}
		},
	},
	// 2. THE REACT UI
	component: HelloComponent,
});

function HelloComponent() {
  const [reply, setReply] = useState('');
  return (
    <main className="p-10">
		<button
		className="bg-blue-500 text-white p-2 rounded"
		onClick={() => {
			// This btn manually fetches its own route's POST handler!
			fetch("/hello", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ name: "TanStacker" }),
			})
			.then((res) => res.json())
			.then((data) => {
				setReply(data.message);
			});
		}}
		>
			Say Hello {reply && `- ${reply}`}	
		</button>
	</main>
  )
}