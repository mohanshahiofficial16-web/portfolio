import { useState } from "react";
import "./AddPoem.css"; // Import the CSS file

const PoemForm = () => {
    const [formData, setFormData] = useState({
        title: "",
        content: "",
        author: "",
        image: null, // Add image state
    });

    const handleChange = (e) => {
        if (e.target.name === "image") {
            setFormData({ ...formData, image: e.target.files[0] }); // Handle file input
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formDataToSend = new FormData(); // Use FormData for file uploads
        formDataToSend.append("title", formData.title);
        formDataToSend.append("content", formData.content);
        formDataToSend.append("author", formData.author);
        if (formData.image) {
            formDataToSend.append("image", formData.image); // Append the image file
        }

        const response = await fetch("http://localhost:5000/api/poems/add", {
            method: "POST",
            body: formDataToSend, // Send FormData instead of JSON
        });

        const data = await response.json();
        alert(data.message);
        if (response.ok) {
            setFormData({ title: "", content: "", author: "", image: null }); // Reset form
        }
    };

    return (
        <div className="poem-form-container">
            <h2>Submit a Poem</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Poem Title"
                    required
                />
                <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    placeholder="Poem Content"
                    rows="4"
                    required
                ></textarea>
                <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="Author Name"
                    required
                />
                <div className="file-input-container">
                    <label htmlFor="image">Upload Image:</label>
                    <input
                        type="file"
                        id="image"
                        name="image"
                        onChange={handleChange}
                        accept="image/*" // Accept only image files
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

export default PoemForm;