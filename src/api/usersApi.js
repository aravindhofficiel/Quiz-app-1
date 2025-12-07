import axiosInstance from "./axiosInstance";

const usersApi = {
  // Get all users (admin only)
  getUsers: async () => {
    const res = await axiosInstance.get("/users");
    return res.data;
  },

  // Create a new user (admin creates teachers)
  createUser: async (data) => {
    const res = await axiosInstance.post("/users", data);
    return res.data;
  },

  // Delete user
  deleteUser: async (id) => {
    const res = await axiosInstance.delete(`/users/${id}`);
    return res.data;
  },
};

export default usersApi;
