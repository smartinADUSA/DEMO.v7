"use client";

import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  async function search(value: string) {
    setLoading(true);

    try {
      const response = await fetch(
        "/api/search?q=" + encodeURIComponent(value)
      );

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  function getHydrationScore(item: any) {
    let score = 0;

    const category = (item.category || "").toLowerCase();
    const name = (item.name || "").toLowerCase();

    if (
      category.includes("produce") ||
      category.includes("fruit") ||
      category.includes("vegetable")
    ) {
      score += 10;
    }

    if (category.includes("beverage")) {
      score += 20;
    }

    if (
      name.includes("water") ||
      name.includes("juice") ||
      name.includes("tea") ||
      name.includes("lemonade") ||
      name.includes("broth") ||
      name.includes("soup")
    ) {
      score += 20;
    }

    if ((item.calories || 0) <= 60) {
      score += 10;
    }

    return Math.min(score, 20);
  }

  function getGLP1Score(item: any) {
    let score = 0;

    if ((item.protein || 0) >= 10) score += 40;
    if ((item.fiber || 0) >= 6) score += 40;

    score += getHydrationScore(item);

    return score;
  }

  const filteredResults = results
    .filter((item) => {
      if (filter === "all") return true;

      if (filter === "glp1") {
        return getGLP1Score(item) >= 60;
      }

      return true;
    })
    .sort(
      (a, b) =>
        getGLP1Score(b) - getGLP1Score(a)
    );

  return (
    <main
      style={{
        background: "#f5f8f5",
        minHeight: "100vh",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <style jsx global>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .icon-tooltip {
          position: relative;
          display: inline-flex;
        }
        
        .tooltip-content {
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.2s ease;
        
          position: absolute;
        
          top: 70px;
          left: 0;
        
          width: 260px;
          max-width: min(260px, 80vw);
        
          background: white;
          color: #333;
        
          border-radius: 12px;
          padding: 12px;
        
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
          border: 1px solid #e5e5e5;
        
          z-index: 9999;
          text-align: left;
        }

        .icon-tooltip:hover .tooltip-content {
          visibility: visible;
          opacity: 1;
        }
      `}</style>

      {/* HEADER */}

      <div
        style={{
          background: "white",
          borderRadius: "16px",
          padding: "24px",
          marginBottom: "24px",
          boxShadow: "0 2px 10px rgba(0,0,0,.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <img
            src="/better-bites-logo.png"
            alt="Better Bites"
            style={{ height: "80px" }}
          />

          <img
            src="/stop-shop-logo.png"
            alt="Stop & Shop"
            style={{ height: "55px" }}
          />
        </div>

        <h1
          style={{
            color: "#138a36",
            marginTop: "20px",
            marginBottom: "6px",
          }}
        >
          Better Bites
        </h1>

        <p
          style={{
            color: "#666",
            fontSize: "18px",
            marginBottom: "12px",
          }}
        >
          Nourishment that meets your goals.
        </p>

        <div
          style={{
            display: "inline-block",
            background: "#e8f7ea",
            color: "#138a36",
            padding: "8px 12px",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          Stop & Shop Wellness Pilot
        </div>
      </div>

      {/* SEARCH */}

      <input
        value={query}
        onChange={(e) => {
          const value = e.target.value;

          setQuery(value);

          if (value.trim()) {
            search(value);
          } else {
            setResults([]);
          }
        }}
        placeholder="Search foods..."
        style={{
          width: "100%",
          maxWidth: "650px",
          padding: "14px",
          borderRadius: "12px",
          border: "1px solid #ccc",
          fontSize: "16px",
          marginBottom: "20px",
        }}
      />

      {/* FILTERS */}

      <div style={{ marginBottom: "24px" }}>
        <button
          onClick={() => setFilter("all")}
          style={buttonStyle}
        >
          All Products
        </button>

        <button
          onClick={() => setFilter("glp1")}
          style={{
            ...buttonStyle,
            marginLeft: "10px",
          }}
        >
          GLP-1 Friendly
        </button>
      </div>

      {/* LOADING */}

      {loading && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "40px",
          }}
        >
          <div style={spinnerStyle}></div>
        </div>
      )}

      {/* RESULTS */}

      {!loading &&
        filteredResults.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "16px",
              marginBottom: "16px",
              boxShadow: "0 2px 10px rgba(0,0,0,.08)",
            }}
          >
            <h3>{item.name}</h3>

            <p>
              <strong>Brand:</strong> {item.brand}
            </p>

            <p>
              <strong>Category:</strong> {item.category}
            </p>

            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "12px",
                marginBottom: "12px",
              }}
            >
              {(item.protein || 0) >= 10 && (
                <div className="icon-tooltip">
                  <img
                    src="/protein-icon.png"
                    alt="Protein"
                    style={{
                      width: "55px",
                      height: "55px",
                      cursor: "pointer",
                    }}
                  />

                  <div className="tooltip-content">
                    <strong>Protein</strong>
                    <br />
                    Provides at least 20% Daily Value of
                    protein (10g or more per serving).
                  </div>
                </div>
              )}

              {(item.fiber || 0) >= 6 && (
                <div className="icon-tooltip">
                  <img
                    src="/fiber-icon.png"
                    alt="Fiber"
                    style={{
                      width: "55px",
                      height: "55px",
                      cursor: "pointer",
                    }}
                  />

                  <div className="tooltip-content">
                    <strong>Fiber</strong>
                    <br />
                    Provides at least 20% Daily Value of
                    fiber (6g or more per serving).
                  </div>
                </div>
              )}

              {getHydrationScore(item) >= 10 && (
                <div className="icon-tooltip">
                  <img
                    src="/hydration-icon.png"
                    alt="Hydration"
                    style={{
                      width: "55px",
                      height: "55px",
                      cursor: "pointer",
                    }}
                  />

                  <div className="tooltip-content">
                    <strong>Hydration</strong>
                    <br />
                    Supports hydration based on food type
                    and nutritional profile.
                  </div>
                </div>
              )}
            </div>

            {getGLP1Score(item) >= 60 && (
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  flexWrap: "wrap",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    background: "#16a34a",
                    color: "white",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    fontWeight: "bold",
                  }}
                >
                  ✅ GLP-1 Friendly
                </div>

                <button
                  onClick={() => setSelectedProduct(item)}
                  style={{
                    border: "1px solid #138a36",
                    background: "white",
                    color: "#138a36",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Why This Is GLP-1 Friendly
                </button>
              </div>
            )}

            <div
              style={{
                color: "#666",
                marginTop: "10px",
              }}
            >
              Calories: {item.calories} • Protein: {item.protein}g • Fiber:{" "}
              {item.fiber}g • Sugar: {item.sugar}g
            </div>
          </div>
        ))}

      {/* MODAL */}

      {selectedProduct && (
        <div
          onClick={() => setSelectedProduct(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "24px",
              maxWidth: "500px",
              width: "100%",
              boxShadow: "0 10px 30px rgba(0,0,0,.25)",
            }}
          >
            <h2
              style={{
                color: "#138a36",
                marginTop: 0,
              }}
            >
              Why This Is GLP-1 Friendly
            </h2>

            <p>
              Better Bites highlights foods that support protein intake,
              fiber intake, and hydration.
            </p>

            {(selectedProduct.protein || 0) >= 10 && (
              <p>
                💪 <strong>Protein:</strong> Provides at least 10g of
                protein per serving (20% Daily Value or more).
              </p>
            )}

            {(selectedProduct.fiber || 0) >= 6 && (
              <p>
                🌾 <strong>Fiber:</strong> Provides at least 6g of fiber
                per serving (20% Daily Value or more).
              </p>
            )}

            {getHydrationScore(selectedProduct) >= 10 && (
              <p>
                💧 <strong>Hydration:</strong> Product characteristics
                indicate hydration support.
              </p>
            )}

            <button
              onClick={() => setSelectedProduct(null)}
              style={{
                background: "#138a36",
                color: "white",
                border: "none",
                padding: "10px 16px",
                borderRadius: "8px",
                cursor: "pointer",
                marginTop: "10px",
                fontWeight: "bold",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

const buttonStyle = {
  backgroundColor: "#138a36",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const spinnerStyle = {
  width: "40px",
  height: "40px",
  border: "4px solid #d9d9d9",
  borderTop: "4px solid #138a36",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};