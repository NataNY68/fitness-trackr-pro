import { useState, useEffect } from "react";
import { getActivity, deleteActivity } from "../api/activities";
import { useNavigate, useParams } from "react-router";
import { useAuth } from "../auth/AuthContext";

export default function Activity() {
  let { id } = useParams();
  const [activity, setActivity] = useState();
  const { token } = useAuth();
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const syncActivity = async () => {
    const data = await getActivity(id);
    setActivity(data);
  };

  useEffect(() => {
    syncActivity();
  }, [id]);

  if (!activity) return <p>Loading page ...</p>;
  const { name, creatorName, description } = activity;

  const tryDelete = async () => {
    setError(null);

    try {
      await deleteActivity(token, activity.id);
      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h1>{name}</h1>
      <p>by {creatorName}</p>
      <p>{description}</p>
      {token && <button onClick={tryDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
