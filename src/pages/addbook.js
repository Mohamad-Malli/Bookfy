import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/addbook.css";

function Addbook() {
  const [book, setBook] = useState({
    title: "",
    category: "Fantasy",
    description: ""
  });
  const [imageFile, setImageFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [message, setMessage] = useState(""); // ✅ new
  const [messageType, setMessageType] = useState("success"); // "success" or "error"

  const navigate = useNavigate();

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile || !pdfFile) {
      setMessageType("error");
      setMessage("Please select both an image and a PDF");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    const formData = new FormData();
    formData.append("title", book.title);
    formData.append("category", book.category);
    formData.append("description", book.description);
    formData.append("Image", imageFile);
    formData.append("Pdf", pdfFile);

    try {
      const res = await fetch("http://localhost:5000/add-book", {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (res.ok) {
        setMessageType("success");
        setMessage(data.message);
        setBook({ title: "", category: "Fantasy", description: "" });
        setImageFile(null);
        setPdfFile(null);

        // automatically hide message after 3s
        setTimeout(() => setMessage(""), 3000);

        // Optionally navigate back to shop after 2s
        setTimeout(() => navigate("/shop"), 2000);
      } else {
        setMessageType("error");
        setMessage(data.message || "Failed to add book");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (err) {
      console.error(err);
      setMessageType("error");
      setMessage("Failed to add book");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="addbook-page">
      <h1 className="addbook-title">Add New Book</h1>

      {/*Display on-page message */}
      {message && (
        <div className={`form-message ${messageType}`}>
          {message}
        </div>
      )}

      <form className="addbook-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Book Title</label>
          <input type="text" name="title" value={book.title} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select name="category" value={book.category} onChange={handleChange}>
            <option value="Action">Action</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Children">Children</option>
          </select>
        </div>

        <div className="form-group">
          <label>Book Image</label>
          <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} required />
        </div>

        <div className="form-group">
          <label>Book PDF</label>
          <input type="file" accept="application/pdf" onChange={(e) => setPdfFile(e.target.files[0])} required />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea name="description" rows="4" value={book.description} onChange={handleChange}></textarea>
        </div>

        <button type="submit" className="submit-btn">Add Book</button>
      </form>
    </div>
  );
}

export default Addbook;
