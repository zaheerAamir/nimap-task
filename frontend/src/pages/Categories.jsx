import { useEffect, useState } from "react";
import "../App.css";

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container">
      <h1 className="title">Categories</h1>

      <button
        className="create-btn"
        onClick={() => {
          const name = window.prompt("Enter category name");

          if (!name) return;

          fetch("http://localhost:8080/categories", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              categoryName: name,
            }),
          })
            .then((res) => res.json())
            .then((newCategory) => {
              setCategories((prev) => [...prev, newCategory]);
            })
            .catch((err) => console.error(err));
        }}
      >
        + Create Category
      </button>

      {categories.length === 0 ? (
        <p className="loading">Loading...</p>
      ) : (
        <div className="grid">
          {categories.map((cat) => (
            <div className="card" key={cat.CategoryId}>
              <h2>{cat.CategoryName}</h2>

              <div className="btn-group">
                <button
                  onClick={() => {
                    localStorage.setItem("editCategoryId", cat.CategoryId);
                    localStorage.setItem("editCategoryName", cat.CategoryName);
                    window.location.href = "/edit-category";
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    const confirmDelete = window.confirm(
                      "Are you sure you want to delete?"
                    );

                    if (!confirmDelete) return;

                    fetch(`http://localhost:8080/categories/${cat.CategoryId}`, {
                      method: "DELETE",
                    })
                      .then((res) => res.json())
                      .then(() => {
                        setCategories((prev) =>
                          prev.filter((c) => c.CategoryId !== cat.CategoryId)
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
      )}
    </div>
  );
}

export default Categories;
