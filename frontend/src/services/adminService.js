import api from "./api";

export const login = async (email, password) => {
  const res = await api.post("/login", { email, password });
  return res.data;
};

export const getUsers = async () => (await api.get("/users")).data;
export const getDevices = async () => (await api.get("/devices")).data;
export const getTransactions = async () => (await api.get("/transactions")).data;

export const verifyDevice = async (deviceId) =>
  (await api.post(`/verify-device/${deviceId}`)).data;
