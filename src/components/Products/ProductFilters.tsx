"use client";

interface ProductFiltersProps {
  categories: string[];
  tags: string[];
  selectedCategory: string | null;
  selectedTags: string[];
  onCategoryChange: (category: string | null) => void;
  onTagToggle: (tag: string) => void;
}

export default function ProductFilters({
  categories,
  tags,
  selectedCategory,
  selectedTags,
  onCategoryChange,
  onTagToggle,
}: ProductFiltersProps) {
  return (
    <div
      style={{
        marginBottom: "30px",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignContent: "center",
        gap: "2vw",
      }}
    >
      {/* Categorieën */}
      <div
        style={{
          marginBottom: "15px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignContent: "center",
          gap: "1vw",
        }}
      >
        <p style={{ marginBottom: "10px" }}>categorieën</p>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
            alignContent: "center",
          }}
        >
          <button
            onClick={() => onCategoryChange(null)}
            style={{
              padding: "3px 7px",
              width: "fit-content",
              height: "fit-content",
              borderRadius: "20px",
              border: "1px solid #ccc",
              background: selectedCategory === null ? "#333" : "#fff",
              color: selectedCategory === null ? "#fff" : "#333",
              cursor: "url('/images/MuisClick.png'), pointer",
              fontSize: "0.8rem",
            }}
          >
            Alles
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              style={{
                padding: "3px 7px",
                width: "fit-content",
                height: "fit-content",
                borderRadius: "20px",
                border: "1px solid #ccc",
                background: selectedCategory === category ? "#333" : "#fff",
                color: selectedCategory === category ? "#fff" : "#333",
                cursor: "url('/images/MuisClick.png'), pointer",
                fontSize: "0.8rem",
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div
        style={{
          marginBottom: "15px",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignContent: "center",
          gap: "1vw",
        }}
      >
        <p
          style={{
            marginBottom: "10px",
          }}
        >
          materialen
        </p>
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
            alignContent: "center",
          }}
        >
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => onTagToggle(tag)}
              style={{
                padding: "3px 7px",
                width: "fit-content",
                height: "fit-content",
                borderRadius: "20px",
                border: "1px solid #ccc",
                background: selectedTags.includes(tag) ? "#1f1f1f" : "#fff",
                color: selectedTags.includes(tag) ? "#fff" : "#333",
                cursor: "url('/images/MuisClick.png'), pointer",
                fontSize: "0.8rem",
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
