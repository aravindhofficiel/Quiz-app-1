import API from "./axiosInstance";

const teacherApi = {
  // Questions
  createQuestion: (data) => API.post("/teacher/questions", data).then(r => r.data),
  getQuestions: () => API.get("/teacher/questions").then(r => r.data),
  updateQuestion: (id, data) => API.put(`/teacher/questions/${id}`, data).then(r => r.data),
  deleteQuestion: (id) => API.delete(`/teacher/questions/${id}`).then(r => r.data),

  // Quizzes
  createQuiz: (data) => API.post("/teacher/quizzes", data).then(r => r.data),
  getQuizzes: () => API.get("/teacher/quizzes").then(r => r.data),
  getQuiz: (id) => API.get(`/teacher/quizzes/${id}`).then(r => r.data),
  deleteQuiz: (id) => API.delete(`/teacher/quizzes/${id}`).then(r => r.data),

  // Results
  getResults: () => API.get("/teacher/results").then(r => r.data),
};

export default teacherApi;
