import { useApp } from "../context/AppContext";

export default function Alert() {
  const { alert } = useApp();

  if (!alert) return null;

  return <div className={`alert alert-${alert.type}`}>{alert.message}</div>;
}