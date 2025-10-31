import React, { useEffect, useState } from "react";
import {
  getAllUsers,
  getAllDevices,
  getAllTransactions,
  verifyDevice,
} from "../../services/adminService";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [devices, setDevices] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersData, devicesData, txData] = await Promise.all([
        getAllUsers(),
        getAllDevices(),
        getAllTransactions(),
      ]);
      setUsers(usersData);
      setDevices(devicesData);
      setTransactions(txData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleVerify = async (serialNumber) => {
    try {
      const res = await verifyDevice(serialNumber);
      setMessage(res.message);
      fetchData(); // refresh tables
    } catch (err) {
      setMessage(err.response?.data?.message || "Verification failed");
    }
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {message && <p style={{ color: "green" }}>{message}</p>}

          <h3>Users</h3>
          <table border="1">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Phone</th>
                <th>Verified</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.fullName}</td>
                  <td>{user.phone}</td>
                  <td>{user.verified ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Devices</h3>
          <table border="1">
            <thead>
              <tr>
                <th>Name</th>
                <th>Serial Number</th>
                <th>Verified</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device) => (
                <tr key={device._id}>
                  <td>{device.name}</td>
                  <td>{device.serialNumber}</td>
                  <td>{device.verified ? "Yes" : "No"}</td>
                  <td>
                    {!device.verified && (
                      <button onClick={() => handleVerify(device.serialNumber)}>
                        Verify
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Transactions</h3>
          <table border="1">
            <thead>
              <tr>
                <th>User Phone</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Balance After</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx._id}>
                  <td>{tx.userPhone}</td>
                  <td>{tx.type}</td>
                  <td>{tx.amount}</td>
                  <td>{tx.balanceAfter}</td>
                  <td>{new Date(tx.timestamp).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
