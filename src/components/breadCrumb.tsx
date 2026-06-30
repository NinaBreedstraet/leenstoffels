import { Link, useLocation, useNavigate } from "react-router-dom";
import productsData from ".././products.json";

export default function Breadcrumb() {
  const location = useLocation();
  const navigate = useNavigate();

  const pathnames = location.pathname.split("/").filter((segment) => segment);

  // Geeft een leesbaar label voor een URL-segment
  const getLabel = (segment: string): string => {
    // Check of het segment een product-id is, en gebruik dan de productnaam
    const product = productsData.products.find((p) => p.id === segment);
    if (product) return product.name;

    // Anders: eerste letter hoofdletter maken
    return segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  // Niets tonen op de homepage
  if (pathnames.length === 0) return null;

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "Center",
        gap: "10px",
        padding: "10px 20px",
        fontSize: "14px",
        color: "#666",
      }}
    >
      <button
        onClick={() => navigate(-1)}
        style={{
          border: "none",
          background: "#fff",
          borderRadius: "6px",
          padding: "4px 10px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        <img
          src="/images/Elements-35.png"
          alt=""
          style={{
            width: "1vw",
          }}
        />
      </button>

      <span>
        <Link to="/" style={{ color: "#666", textDecoration: "none" }}>
          Home
        </Link>
        {pathnames.map((segment, index) => {
          const to = "/" + pathnames.slice(0, index + 1).join("/");
          const isLast = index === pathnames.length - 1;

          return (
            <span key={to}>
              {" / "}
              {isLast ? (
                <span style={{ color: "#333", fontWeight: 500 }}>
                  {getLabel(segment)}
                </span>
              ) : (
                <Link to={to} style={{ color: "#666", textDecoration: "none" }}>
                  {getLabel(segment)}
                </Link>
              )}
            </span>
          );
        })}
      </span>
    </nav>
  );
}
