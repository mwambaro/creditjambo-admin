import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-60 bg-blue-700 text-white min-h-screen p-4 space-y-4">
      <Link to="/dashboard" className="block hover:bg-blue-600 p-2 rounded">
        Dashboard
      </Link>
      <Link to="/users" className="block hover:bg-blue-600 p-2 rounded">
        Users
      </Link>
      <Link to="/devices" className="block hover:bg-blue-600 p-2 rounded">
        Devices
      </Link>
      <Link to="/transactions" className="block hover:bg-blue-600 p-2 rounded">
        Transactions
      </Link>
    </div>
  );
}
