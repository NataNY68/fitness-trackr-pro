import { useNavigate, useParams } from "react-router";
import { deleteRoutine, getRoutine } from "../api/routines";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { getActivities } from "../api/activities";
import { createSet, deleteSet } from "../api/sets";

export default function Routine() {
  const [activities, setActivities] = useState([]);
  let { id } = useParams();
  const [routine, setRoutine] = useState();
  const [error, setError] = useState();
  const { token } = useAuth();
  const navigate = useNavigate();

  const syncRoutine = async () => {
    const data = await getRoutine(id);
    setRoutine(data);
  };

  useEffect(() => {
    syncRoutine();
  }, [id]);

  const tryDeleteRoutine = async () => {
    setError(null);

    try {
      await deleteRoutine(token, routine.id);
      navigate("/routines");
    } catch (e) {
      setError(e.message);
    }
  };

  const syncActivities = async () => {
    const data = await getActivities();
    setActivities(data);
  };

  useEffect(() => {
    syncActivities();
  }, []);

  if (!routine) return <p>Loading page</p>;
  const { name, creatorName, goal, sets } = routine;

  const tryCreateSet = async (formData) => {
    setError(null);

    const activityId = formData.get("activityId");
    const count = formData.get("count");
    try {
      await createSet(token, {
        activityId,
        routineId: routine.id,
        count,
      });
      syncRoutine();
    } catch (e) {
      setError(e.message);
    }
  };

  const tryDeleteSet = async (setId) => {
    setError(null);

    try {
      await deleteSet(token, setId);
      syncRoutine();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h1>{name}</h1>
      <p>by {creatorName}</p>
      <p>{goal}</p>
      {token && <button onClick={tryDeleteRoutine}>Delete routine</button>}
      {error && <p role="alert">{error}</p>}
      <h3>Sets</h3>
      {sets.length === 0 ? (
        <p>No sets exist for this routine yet. Please add a new one.</p>
      ) : (
        <ul>
          {sets.map((singleSet) => (
            <li key={singleSet.id}>
              <p>
                {singleSet.name} × {singleSet.count}
              </p>
              {token && (
                <button onClick={() => tryDeleteSet(singleSet.id)}>
                  Delete set
                </button>
              )}
              {error && <p role="alert">{error}</p>}
            </li>
          ))}
          {error && <p role="alert">{error}</p>}
        </ul>
      )}
      <form action={tryCreateSet}>
        <label>Activity</label>
        <select name="activityId">
          {activities.map((activity) => (
            <option value={activity.id} key={activity.id}>
              {activity.name}
            </option>
          ))}
        </select>
        <label>Count</label>
        <input type="number" name="count" />
        <button>Add set</button>
      </form>
    </>
  );
}
