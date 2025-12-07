import "./styles/global.css";
import "./styles/responsive.css";

import AuthProvider from "./contexts/AuthContext";
import AppRouter from "./router/AppRouter";
import { Toaster } from "react-hot-toast";
export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
       <Toaster position="top-right" />
    </AuthProvider>
  );
}
