import { useEffect, useState } from "react";

function EditCategory() {
  const [name, setName] = useState("");
  const [id, setId] = useState(null);

  useEffect(() => {
    const storedId = localStorage.getItem("editCategoryId");
    const storedName = localStorage.getItem("editCategoryName");

    setId(storedId);
    setName(storedName);
  }, []);

  const handleUpdate = () => {
    fetch(`http://localhost:8080/categories/${id}`, {
      method: "PUT", // or PATCH depending on your backend
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        CategoryName: name,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Updated successfully");
        window.location.href = "/categories";
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Edit Category</h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Category name"
      />

      <br /><br />

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default EditCategory;
