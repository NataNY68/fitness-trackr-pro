import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { createRoutine } from "../api/routines";

export default function RoutinesForm({ syncRoutines }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const tryCreateRoutine = async (formData) => {
    const name = formData.get("name");
    const goal = formData.get("goal");
    try {
      await createRoutine(token, { name, goal });
      syncRoutines();
    } catch (e) {
      console.log("error messgae ", e);
      setError(e.message);
    }
  };

  return (
    <>
      <h2>Add a new routine</h2>
      <form action={tryCreateRoutine}>
        <label>
          Name
          <input type="text" name="name" />
        </label>
        <label>
          Goal
          <input type="text" name="goal" />
        </label>
        <button>Add routine</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
