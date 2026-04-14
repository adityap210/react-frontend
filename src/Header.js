import { useState } from "react";

const Header = ({ countr }) => {
  const [name, setName] = useState("A");

  return (
    <div>
      <h1>
        Hello {name} from {countr}
      </h1>

      <button onClick={() => (name === "A" ? setName("B") : setName("A"))}>
        Change Name
      </button>
    </div>
  );
};

export default Header;