import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(
      `http://localhost:8080/products?page=${page}&pageSize=${pageSize}`
    )
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, [page, pageSize]);

  return (
    <div className="container">
      <h1 className="title">Products</h1>

      {error && <p className="error">{error}</p>}
      <button
        className="create-btn"
        onClick={() => {
          const name = window.prompt("Enter product name");
          if (!name) return;

          const categoryId = window.prompt("Enter Category ID");
          if (!categoryId) return;

          fetch("http://localhost:8080/products", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              ProductName: name,
              CategoryId: Number(categoryId),
            }),
          })
            .then(async (res) => {
              const data = await res.json().catch(() => null);
              if (!res.ok) {
                throw new Error(data?.message || "Create failed");
              }

              return data;
            })
            .then((newProduct) => {
              // add to UI
              setProducts((prev) => [newProduct, ...prev]);
              setError("")
            })
            .catch((err) => {
              setError(err.message); // ✅ store error
            });
        }}
      >
        + Create Product
      </button>

      {/* CONTROLS */}
      <div className="controls">
        <div>
          <label>Page: </label>
          <input
            type="number"
            value={page}
            min="1"
            onChange={(e) => setPage(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Page Size: </label>
          <input
            type="number"
            value={pageSize}
            min="1"
            onChange={(e) => setPageSize(Number(e.target.value))}
          />
        </div>
      </div>

      {/* PRODUCT LIST (VERTICAL) */}
      <div className="list">

        {products.map((prod) => (
          <div className="product-card" key={prod.ProductId}>
            <h2>{prod.ProductName}</h2>

            <p>
              Category: <b>{prod.category?.CategoryName}</b>
            </p>

            <div className="product-actions">
              <button
                onClick={() => {
                  const newName = window.prompt(
                    "Enter new product name",
                    prod.ProductName
                  );

                  if (!newName) return;

                  fetch(`http://localhost:8080/products/${prod.ProductId}`, {
                    method: "PATCH",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      productName: newName,
                    }),
                  })
                    .then((res) => {
                      if (!res.ok) throw new Error("Update failed");
                      return res.text();
                    })
                    .then(() => {
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.ProductId === prod.ProductId
                            ? { ...p, ProductName: newName }
                            : p
                        )
                      );
                    })
                    .catch((err) => console.error(err));
                }}
              >
                Edit
              </button>

              <button
                onClick={() => {
                  const confirmDelete = window.confirm(
                    "Are you sure you want to delete this product?"
                  );

                  if (!confirmDelete) return;

                  fetch(`http://localhost:8080/products/${prod.ProductId}`, {
                    method: "DELETE",
                  })
                    .then((res) => {
                      if (!res.ok) throw new Error("Delete failed");
                      return res.text();
                    })
                    .then(() => {
                      setProducts((prev) =>
                        prev.filter((p) => p.ProductId !== prod.ProductId)
                      );
                    })
                    .catch((err) => console.error(err));
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
