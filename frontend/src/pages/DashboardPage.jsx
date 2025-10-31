import React, { useEffect, useState } from "react";
import { getUsers, getDevices, getTransactions, verifyDevice } from "../services/adminService";

function DashboardPage() {
  const [users, setUsers] = useState([]);
  const [devices, setDevices] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const loadData = async () => {
    const [u, d, t] = await Promise.all([
      getUsers(),
      getDevices(),
      getTransactions(),
    ]);
    setUsers(u);
    setDevices(d);
    setTransactions(t);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleVerify = async (id) => {
    await verifyDevice(id);
    loadData();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">
        Admin Dashboard
      </h1>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Users</h2>
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-indigo-50">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b">
                  <td className="p-3">{u.fullName}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.phoneNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Devices</h2>
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-indigo-50">
              <tr>
                <th className="p-3">Device ID</th>
                <th className="p-3">User</th>
                <th className="p-3">Verified</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((d) => (
                <tr key={d._id} className="border-b">
                  <td className="p-3">{d.deviceId}</td>
                  <td className="p-3">{d.userId?.fullName}</td>
                  <td className="p-3">{d.verified ? "✅" : "❌"}</td>
                  <td className="p-3">
                    {!d.verified && (
                      <button
                        onClick={() => handleVerify(d.deviceId)}
                        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Verify
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Transactions</h2>
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-indigo-50">
              <tr>
                <th className="p-3">User</th>
                <th className="p-3">Type</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t._id} className="border-b">
                  <td className="p-3">{t.userId?.fullName}</td>
                  <td className="p-3">{t.type}</td>
                  <td className="p-3">{t.amount}</td>
                  <td className="p-3">
                    {new Date(t.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
