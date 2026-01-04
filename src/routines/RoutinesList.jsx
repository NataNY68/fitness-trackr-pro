import { Link } from "react-router";

export default function RoutinesList({ routines }) {
  return (
    <ul>
      {routines.map((routine) => (
        <li key={routine.id}>
          <Link to={"/routines/" + routine.id}>{routine.name}</Link>
        </li>
      ))}
    </ul>
  );
}
