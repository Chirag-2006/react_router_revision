import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Layout from "./Layout.jsx";
import { About, Chirag, Contact, Github, Home, User } from "./components";
import { getUserInfo } from "./components/Github/githubInfo.js";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout />,
//     children: [
//       {
//         path: "",
//         element: <Home />,
//       },
//       {
//         path: "about",
//         element: <About />,
//       },
//       {
//         path:'contact',
//         element: <Contact />
//       },
//     ],
//   },
// ]);

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="about" element={<About />}>
        {/* <Route path="chirag" element={<Chirag />} />*/} // ye nested route ke liye 
        about me Outlet use kanr hoga
      </Route>
      <Route path="about/chirag" element={<Chirag />} /> // aur ye eak aagl route hai 
      <Route path="contact" element={<Contact />} />
      <Route path="user/:userId" element={<User />} />
      <Route loader={getUserInfo} path="github" element={<Github />} />
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider
      router={router}
      // hydrateFallbackElement={<div className="loading">Loading...</div>}
    />
  </StrictMode>,
);
