import { createServerFn } from "@tanstack/react-start";

export const getPokemonFn = createServerFn({ method: "GET" }).handler(
	async () => {
		// This will ONLY log on your secure backend server
		console.log("Executing secure database/API call on the server...");

		const response = await fetch(
			// "https://pokeapi.co/api/v2/pokemon?offset=20&limit=5",
            "https://pokeapi.co/api/v2/pokemon",
		);
		const data = await response.json();
		return data;
	},
);

export const saveFavoritePokemonFn = createServerFn({ method: "POST" })
.inputValidator((name: string) => name)
.handler( async ({ data }) => {
    console.log("Saving data to our secure database.....");
    
	await new Promise((resolve) => setTimeout(resolve, 1000));

	return { success: true, saved: data };
});