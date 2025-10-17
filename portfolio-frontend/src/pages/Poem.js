import { useEffect, useState } from "react";

const Poems = () => {
    const [poems, setPoems] = useState([]);

    useEffect(() => {
        const fetchPoems = async () => {
            const response = await fetch("http://localhost:5000/api/poems");
            const data = await response.json();
            setPoems(data);
        };
        fetchPoems();
    }, []);

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h2 className="text-xl font-semibold mb-4">All Poems</h2>
            {poems.length === 0 ? (
                <p>No poems available</p>
            ) : (
                poems.map((poem) => (
                    <div key={poem._id} className="border p-4 rounded mb-2">
                        <h3 className="text-lg font-bold">{poem.title}</h3>
                        <p>{poem.content}</p>
                        <p className="text-sm text-gray-500">- {poem.author}</p>
                    </div>
                ))
            )}
        </div>
    );
};

export default Poems;
