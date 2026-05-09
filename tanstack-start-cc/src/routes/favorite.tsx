import { saveFavoritePokemonFn } from '#/server/pokemon';
import { createFileRoute } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';

export const Route = createFileRoute('/favorite')({
  component: FavoritePage,
})

function FavoritePage() {
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');

  const savePokemon = useServerFn(saveFavoritePokemonFn);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Saving...');
    await savePokemon({data: name});
    setStatus(`Saved ${name} as your favorite Pokemon!`);
  };

  return <main className="page-wrap px-4 pb-8 pt-14">
    <h1>Save a Pokemon</h1>
    <form onSubmit={handleSubmit} className="mt-6 space-x-4">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Pokemon Name"
        className="border p-2 rounded"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded"
      >
        Save Favorite
      </button>
    </form>
    <p className="mt-4">{status}</p>
  </main>
}
