import React, { useState } from "react";
import { Container, LogoutBtn, Logo } from "../index";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false); 
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", slug: "/", active: true },
    { name: "Login", slug: "/login", active: !authStatus },
    { name: "Signup", slug: "/signup", active: !authStatus },
    { name: "All Posts", slug: "/all-posts", active: authStatus },
    { name: "Add Post", slug: "/add-post", active: authStatus },
  ];

  return (
    <header className="bg-white shadow-md dark:bg-gray-800 dark:text-gray-200">
      <Container>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4">
          <div className="flex items-center justify-between">
            <Logo width="70px" />
            <button
              className="md:hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              onClick={() => setOpen(!open)}
            >
              <svg
                className="w-6 h-6 text-gray-900 dark:text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                {!open ? (
                  <path
                    fillRule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM9 15a1 1 0 011-1h6a1 1 0 110 2h-6a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                ) : (
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                )}
              </svg>
            </button>
          </div>

          <nav
            className={`flex-col md:flex md:flex-row md:items-center md:justify-end ${
              open ? "flex" : "hidden"
            } mt-2 md:mt-0`}
          >
            {navItems
              .filter((item) => item.active)
              .map((item) => (
                <button
                  key={item.name}
                  onClick={() => navigate(item.slug)}
                  className="px-4 py-2 mt-2 text-sm font-semibold text-white hover:text-gray-700 rounded-lg hover:bg-gray-200  focus:outline-none md:ml-4"
                >
                  {item.name}
                </button>
              ))}

            {authStatus && (
              <div className="mx-auto md:ml-4 px-2 py-2 mt-2 text-sm font-semibold text-white hover:text-gray-700 rounded-lg hover:bg-gray-200 focus:outline-none">
                <LogoutBtn />
              </div>
            )}
          </nav>
        </div>
      </Container>
    </header>
  );
};

export default Header;
