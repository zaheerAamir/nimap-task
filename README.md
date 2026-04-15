# 📚 School Management API

A simple backend API to manage Categories and Products.

---

## 🚀 Features

### 1. Categories 
* Create new Category 
* Fetch all Categories 
* Update a Category 
* Delete a Category 

---

### 2. Products 
* Create new Product 
* Fetch all Products 
* Update a Product
* Delete a Product 

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Prisma ORM

---

## 📦 Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/zaheerAamir/nimap-backend.git
cd nimap-backend
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Setup Environment Variables

Create a `.env` file in the root directory and add:

```
DATABASE_URL="your_database_connection_string"
```

### Example (Render PostgreSQL):

```
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
```

---

### 4. Generate Prisma Client

```
npx prisma generate
```

---

### 5. Push schema to database

```
npx prisma db push
```

---

### 6. Start the server

```
npm run dev
```

Server will run on:

```
http://localhost:8080
```

---

## 📌 API Endpoints

### 🔹 Health Check

```
GET /healthCheck
```

**Description:**
Checks if the server is running.

---

### 🔹 Create Category 

```
POST /categories
```

**Body:**

```
{ 
   "categoryName": "example"
}
```

---

### 🔹 List Categories

```
GET /categories
```

---

### 🔹 GET Category with id
```
GET /categories/:id
```

---


### 🔹 Update Category
```
PUT /categories/:id
```
**Body:**

```
{ 
   "categoryName": "example"
}
```

---

### 🔹 Delete Category
```
DELETE /categories/:id
```

---

### 🔹 Create Product 

```
POST /products
```

**Body:**

```
{ 
   "ProductName": "example", 
   "CategoryId": 1 
}

```

---


### 🔹 List Products 

```
GET /products
```

---

### 🔹 GET Product with id
```
GET  /products/:id
```

---

### 🔹 Update Product 
```
PATCH /products/:id
```
**Body:**

```
{ 
   "productName": "example"
}
```

---

### 🔹 Delete Product 
```
DELETE /products/:id
```

---

## Start the frontend server

```
npm run dev
```

Server will run on:

```
http://localhost:5173/
```

---

## 📄 License

This project is for assignment/demo purposes.


