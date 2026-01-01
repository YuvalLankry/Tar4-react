import { Link } from "react-router-dom";
import { characters } from "./data";

function Characters() {
  return (
    <div>
      <h2>דמויות</h2>
      <ul>
        {characters.map((c) => (
          <li key={c.id}>
            <Link to={`/characters/${c.id}`}>{c.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Characters;
