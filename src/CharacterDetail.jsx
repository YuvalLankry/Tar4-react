import { useParams } from "react-router-dom";
import { characters } from "./data";

function CharacterDetails() {
  const { id } = useParams();
  const numericId = Number(id);
  const character = characters.find((c) => c.id === numericId);

  if (!character) {
    return <p>דמות לא נמצאה</p>;
  }

  const color = character.side === "Dark" ? "red" : "blue";

  return (
    <div>
      <h2 style={{ color }}>{character.name}</h2>
      <p>Role: {character.role}</p>
      <p>Side: {character.side}</p>
    </div>
  );
}

export default CharacterDetails;
