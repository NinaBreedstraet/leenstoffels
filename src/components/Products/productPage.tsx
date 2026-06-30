import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import productsData from "../../products.json";
import styles from "./Product.module.scss";

type AccordionKey = "description" | "dimensions" | "material" | "origin";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = productsData.products.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [openSection, setOpenSection] = useState<AccordionKey | null>(
    "description",
  );

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!product) {
    return <div className={styles.notFound}>Product niet gevonden</div>;
  }

  const toggle = (key: AccordionKey) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  const sections: {
    key: AccordionKey;
    label: string;
    content: React.ReactNode;
  }[] = [
    {
      key: "description",
      label: "Beschrijving",
      content: <p>{product.description}</p>,
    },
    {
      key: "dimensions",
      label: "Afmetingen",
      content: (
        <div className={styles.dimGrid}>
          <div className={styles.dimItem}>
            <span className={styles.dimLabel}>Lengte</span>
            <span className={styles.dimValue}>
              {product.dimensions.length_cm} cm
            </span>
          </div>
          <div className={styles.dimItem}>
            <span className={styles.dimLabel}>Breedte</span>
            <span className={styles.dimValue}>
              {product.dimensions.width_cm} cm
            </span>
          </div>
          <div className={styles.dimItem}>
            <span className={styles.dimLabel}>Hoogte</span>
            <span className={styles.dimValue}>
              {product.dimensions.height_cm} cm
            </span>
          </div>
          <div className={styles.dimItem}>
            <span className={styles.dimLabel}>Gewicht</span>
            <span className={styles.dimValue}>
              {product.dimensions.weight_kg} kg
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "material",
      label: "Materiaal",
      content: <p>{product.material ?? "Niet opgegeven"}</p>,
    },
    {
      key: "origin",
      label: "Oorsprong",
      content: <p>{product.origin ?? "Niet opgegeven"}</p>,
    },
  ];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft")
        setLightboxIndex(
          (i) => (i - 1 + product.images.length) % product.images.length,
        );
      if (e.key === "ArrowRight")
        setLightboxIndex((i) => (i + 1) % product.images.length);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxOpen, product.images.length]);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{product.name}</h1>

      <div className={styles.layout}>
        {/* Afbeeldingen */}
        <div className={styles.images}>
          <div
            className={styles.mainImage}
            onClick={() => {
              setLightboxIndex(activeImage);
              setLightboxOpen(true);
            }}
            role="button"
            aria-label="Afbeelding vergroten"
          >
            <img
              src={product.images[activeImage]?.url}
              alt={product.images[activeImage]?.alt}
            />
            <span className={styles.zoomHint}>🔍 vergroten</span>
          </div>
          {product.images.length > 1 && (
            <div className={styles.thumbs}>
              {product.images.map((img, i) => (
                <button
                  key={img.url}
                  className={`${styles.thumb} ${i === activeImage ? styles.thumbActive : ""}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={img.alt}
                >
                  <img src={img.url} alt={img.alt} />
                </button>
              ))}
            </div>
          )}
        </div>

        {lightboxOpen && (
          <div
            className={styles.lightbox}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxOpen(false);
            }}
            role="dialog"
            aria-modal="true"
          >
            <button
              className={styles.lbClose}
              onClick={() => setLightboxOpen(false)}
              aria-label="Sluiten"
            >
              <img src="/images/Elements-30.png" alt="" />
            </button>
            <button
              className={styles.lbPrev}
              onClick={() =>
                setLightboxIndex(
                  (i) =>
                    (i - 1 + product.images.length) % product.images.length,
                )
              }
            >
              <img src="/images/Elements-35.png" alt="" />
            </button>
            <button
              className={styles.lbNext}
              onClick={() =>
                setLightboxIndex((i) => (i + 1) % product.images.length)
              }
            >
              <img src="/images/Elements-36.png" alt="" />
            </button>

            <img
              className={styles.lbImage}
              src={product.images[lightboxIndex]?.url}
              alt={product.images[lightboxIndex]?.alt}
            />

            <div className={styles.lbThumbs}>
              {product.images.map((img, i) => (
                <button
                  key={img.url}
                  className={`${styles.lbThumb} ${i === lightboxIndex ? styles.lbThumbActive : ""}`}
                  onClick={() => setLightboxIndex(i)}
                >
                  <img src={img.url} alt={img.alt} />
                </button>
              ))}
            </div>

            <span className={styles.lbCounter}>
              {lightboxIndex + 1} / {product.images.length}
            </span>
          </div>
        )}

        {/* Info */}
        <div className={styles.info}>
          <p className={styles.price}>
            {product.price.toFixed(2)} {product.currency}
          </p>

          <div className={styles.accordion}>
            {sections.map(({ key, label, content }) => (
              <div key={key} className={styles.accItem}>
                <button
                  className={`${styles.accHeader} ${openSection === key ? styles.accHeaderOpen : ""}`}
                  onClick={() => toggle(key)}
                  aria-expanded={openSection === key}
                >
                  <span>{label}</span>
                  <span className={styles.accIcon} aria-hidden="true">
                    {openSection === key ? "−" : "+"}
                  </span>
                </button>
                {openSection === key && (
                  <div className={styles.accBody}>{content}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
