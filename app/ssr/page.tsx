export default async function Page() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon/bulbasaur");
  const result = await response.json();
  const sprite = result?.sprites?.front_default;

  return (
    <img src={sprite} height={500} width={500} alt="picture of Bulbasaur"></img>
  );
}
