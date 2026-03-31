import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";

import Navbar          from "./components/Navbar";
import Footer          from "./components/Footer";
import ToastContainer  from "./components/ToastContainer";

import Home     from "./pages/Home";
import Login    from "./pages/Login";
import Register from "./pages/Register";
import Find     from "./pages/Find";
import Details  from "./pages/Details";
import Profile  from "./pages/Profile";
import Matches  from "./pages/Matches";
import Messages from "./pages/Messages";
import About    from "./pages/About";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <ToastContainer />
        <main>
          <Routes>
            <Route path="/"            element={<Home />} />
            <Route path="/login"       element={<Login />} />
            <Route path="/register"    element={<Register />} />
            <Route path="/find"        element={<Find />} />
            <Route path="/details/:id" element={<Details />} />
            <Route path="/profile"     element={<Profile />} />
            <Route path="/matches"     element={<Matches />} />
            <Route path="/messages"    element={<Messages />} />
            <Route path="/about"       element={<About />} />
            <Route path="*"            element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </AppProvider>
  );
}
