import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

// Simulated DB call
const fetchTipById = async (id) => {
  const mockDB = [
    {
      id: "1",
      title: "Grow Basil Indoors",
      category: "Indoor Gardening",
      description: "Use a sunny windowsill and water twice a week.",
      imageUrl: "https://via.placeholder.com/150",
      availability: "Public",
      difficulty: "Easy",
      topic: "Basil",
      userEmail: "user@example.com",
      userName: "Ali Gardener",
    },
  ];
  return mockDB.find((tip) => tip.id === id);
};

const DeleteTipPage = () => {
  const { id } = useParams();
  const [tip, setTip] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800 });
    const loadTip = async () => {
      const data = await fetchTipById(id);
      if (!data) {
        alert("Tip not found");
        navigate("/my-tips");
      }
      setTip(data);
    };
    loadTip();
  }, [id, navigate]);

  const handleDelete = () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this tip?");
    if (confirmDelete) {
      // Replace this with your actual delete DB call
      console.log(`Deleting tip with ID: ${id}`);
      alert("Tip deleted successfully!");
      navigate("/my-tips");
    }
  };

  if (!tip) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 mt-10 bg-white rounded-xl shadow-xl">
      <h2 data-aos="fade-down" className="text-2xl font-bold text-red-600 text-center mb-6">
        🗑️ Delete Tip Confirmation
      </h2>

      <div data-aos="fade-up" className="space-y-4 text-sm md:text-base">
        <div>
          <strong>Title:</strong> {tip.title}
        </div>
        <div>
          <strong>Topic:</strong> {tip.topic}
        </div>
        <div>
          <strong>Category:</strong> {tip.category}
        </div>
        <div>
          <strong>Difficulty:</strong> {tip.difficulty}
        </div>
        <div>
          <strong>Availability:</strong> {tip.availability}
        </div>
        <div>
          <strong>Description:</strong> <p className="mt-1 text-gray-700">{tip.description}</p>
        </div>
        <div>
          <strong>Image:</strong>
          <img
            src={tip.imageUrl}
            alt={tip.title}
            className="w-full max-w-xs mt-2 rounded-md shadow-sm"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="text-gray-600 text-sm">User Name:</label>
            <input
              type="text"
              value={tip.userName}
              readOnly
              className="w-full border px-3 py-2 rounded-lg bg-gray-100"
            />
          </div>
          <div>
            <label className="text-gray-600 text-sm">User Email:</label>
            <input
              type="email"
              value={tip.userEmail}
              readOnly
              className="w-full border px-3 py-2 rounded-lg bg-gray-100"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-all"
          >
            Yes, Delete
          </button>
          <button
            onClick={() => navigate("/my-tips")}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded-lg font-semibold transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTipPage;
