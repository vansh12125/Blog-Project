import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import authService from "./appwriter/auth";
import { login, logout } from "./store/authSlice";
import { Header, Footer, Home } from "./components/index";

function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    authService
      .getCurrentUser()
      .then((user) => {
        
        if (user) {
          
          dispatch(login({ userData: user }));
          console.log("App init - dispatched user:", user); 
        } else {
          dispatch(logout());
        }
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-lg">
        Loading...
      </div>
    );
  }

  return (
    <div>
      <Home />
    </div>
  );
}

export default App;
