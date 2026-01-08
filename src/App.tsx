import { useCallback, useState, type ChangeEvent } from "react";

import "./App.css";
import { MemoizedApp } from "./memoized-component";
import type { User } from "./types";

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState<User>({
    firstName: "",
    lastName: "",
    age: 0,
  });

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const [firstName, lastName] = event.target.value.split(" ");

    setUser({
      ...user,
      firstName,
      lastName,
    });
  };

  const handleOnClick = useCallback(() => console.log("clicked"), []);

  return (
    <>
      <div>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        <input onChange={handleInputChange} />

        <p>Typed in value is {JSON.stringify(user)}</p>
      </div>

      <MemoizedApp user={user} onClick={handleOnClick} />
    </>
  );
}

export default App;
