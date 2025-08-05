export const revalidate = 60;
export const dynamicParams = true;

export const generateStaticParams = () => {
  const eeveelutions = [
    "vaporeon",
    "jolteon",
    "flareon",
    "espeon",
    "umbreon",
    "leafeon",
    "glaceon",
    "sylveon",
  ];
  return eeveelutions.map((pokemon) => ({
    name: pokemon,
  }));
};

export default async function Page({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  if (!response.ok) {
    return <p>Error fetching pokemon data </p>;
  }
  const result = await response.json();
  const sprite = result?.sprites?.front_default;
  const currentDate = new Date().toLocaleString();
  return (
    <>
      <img
        src={sprite}
        height={500}
        width={500}
        alt={`picture of ${name}`}
      ></img>
      <p>Data fetched at: {currentDate}</p>
    </>
  );
}
