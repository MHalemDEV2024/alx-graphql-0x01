import { useQuery } from "@apollo/client/react";
import { GET_EPISODES } from "@/graphql/queries";

export default function Home() {
  const { loading, error, data } = useQuery(GET_EPISODES, {
    variables: { page: 1 },
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data) return <p>No data</p>;

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Rick & Morty Episodes</h1>
      <ul className="space-y-2">
        {(data as any).episodes.results.map((episode: any) => (
          <li key={episode.id} className="border p-3 rounded-lg">
            <h2 className="font-semibold">{episode.name}</h2>
            <p>{episode.episode} - {episode.air_date}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
