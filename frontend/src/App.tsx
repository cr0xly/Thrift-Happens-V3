import "./App.css";
import BrowsePage from "./Components/BrowsePage";
import HomePage from "./Components/HomePage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./Components/LoginPage";
import RegisterPage from "./Components/RegisterPage";
import PrivateRoute from "./Components/PrivateRoute";
import CustomerPage from "./Components/CustomerPage";
import AdminPage from "./Components/AdminPage";
import NotAuthorizedPage from "./Components/NotAuthorizedPage";
import PageNotFound from "./Components/PageNotFound";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<PrivateRoute requiredRole="customer" />}>
            <Route path="/shop" element={<CustomerPage />} />
          </Route>
          <Route element={<PrivateRoute requiredRole="admin" />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>
          <Route path="/not-authorized" element={<NotAuthorizedPage />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
