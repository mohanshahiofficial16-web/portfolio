const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("title", formData.title);
    formDataToSend.append("content", formData.content);
    formDataToSend.append("author", formData.author);
    if (formData.image) {
        formDataToSend.append("image", formData.image);
    }

    try {
        const response = await fetch("http://localhost:5000/api/poems/add", {
            method: "POST",
            body: formDataToSend, // Do NOT manually set Content-Type
        });

        const data = await response.json();
        alert(data.message);

        if (response.ok) {
            setFormData({ title: "", content: "", author: "", image: null });
        }
    } catch (error) {
        console.error("Error submitting form:", error);
    }
};
