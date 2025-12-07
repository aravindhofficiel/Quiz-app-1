import API from "./axiosInstance";

const quizApi = {
  getMyQuizzes: async () => {
    const res = await API.get("/teacher/quizzes");
    return res.data;
  },

  deleteQuiz: async (id) => {
    const res = await API.delete(`/teacher/quizzes/${id}`);
    return res.data;
  },

  getQuiz: async (id) => {
    const res = await API.get(`/teacher/quizzes/${id}`);
    return res.data;
  },

  createQuiz: async (data) => {
    const res = await API.post("/teacher/quizzes", data);
    return res.data;
  },
};

export default quizApi;
