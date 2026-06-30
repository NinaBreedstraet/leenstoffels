import { createBrowserRouter, Outlet } from "react-router-dom";
import Navigation from "./components/navigation/navigation";
import Footer from "./components/navigation/footer";
import Home from "./pages/Home/home";
import Portfolio from "./pages/Portfolio/portfolio";
import Shop from "./pages/Shop/shop";
import About from "./pages/Contact/Contact";
import ProductPage from "./components/Products/productPage";
import Breadcrumb from "./components/breadCrumb";
import SvgFilters from "./components/filters";
import ProjectPage from "./pages/Portfolio/projectPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <SvgFilters />
        <Navigation />
        <div style={{ paddingTop: "15vh", flex: 1 }}>
          <Breadcrumb />
          <Outlet />
        </div>
        <Footer />
      </div>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "shop", element: <Shop /> },
      { path: "about", element: <About /> },
      { path: "shop/:id", element: <ProductPage /> },
      { path: "portfolio/:id", element: <ProjectPage /> },
    ],
  },
]);

export default router;
