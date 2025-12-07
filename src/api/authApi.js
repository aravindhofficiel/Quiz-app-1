import axiosInstance from "./axiosInstance";

const authApi = {
  register: async (data) => {
    const res = await axiosInstance.post("/auth/register", data);
    return res.data;
  },

  login: async (data) => {
    const res = await axiosInstance.post("/auth/login", data);
    return res.data;
  },

  me: async () => {
    const res = await axiosInstance.get("/auth/me");
    return res.data;
  },
};

export default authApi;
