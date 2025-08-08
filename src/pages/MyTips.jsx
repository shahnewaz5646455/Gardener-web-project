import React, { use, useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link, useLoaderData, useNavigate } from "react-router";
import { Authcontext } from "../contexts/Authprovider";
import Swal from "sweetalert2";
import { FaEdit, FaTrash } from "react-icons/fa"; // Import icons

const MyTips = () => {
  const data = useLoaderData();
  const { user } = use(Authcontext);
  const [userTips, setUserTips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800 });
    if (user && data) {
      const minetips = data.filter(
        (item) => item.email === user.email && item.name === user.displayName
      );
      setUserTips(minetips);
    }
  }, [data, user]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://server-eta-three-60.vercel.app/tipdelete/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your tips has been deleted.",
                icon: "success",
              });
              const remainingtips = userTips.filter((tip) => tip._id !== id);
              setUserTips(remainingtips);
            }
          });
      }
    });
  };

  return (
    <div className="max-w-5xl min-h-screen mx-auto px-2 sm:px-4 py-6 sm:py-10">
      <h2
        data-aos="fade-down"
        className="text-2xl sm:text-3xl font-bold text-center text-green-500 mb-4 sm:mb-6"
      >
        🌿 My Garden Tips
      </h2>

      <div data-aos="fade-up" className="overflow-x-auto shadow-xl rounded-xl">
        <table className="min-w-full text-xs sm:text-sm md:text-base">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="py-2 sm:py-3 px-2 sm:px-4 text-left">Thumbnail</th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 text-left">Title</th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 text-left">Category</th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 text-left">
                Availability
              </th>
              <th className="py-2 sm:py-3 px-2 sm:px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {userTips.map((tip) => (
              <tr key={tip._id} className="border-b transition duration-150">
                <td className="py-2 sm:py-3 px-2 sm:px-4">
                  {tip.imageUrl ? (
                    <img
                      src={tip.imageUrl}
                      alt={tip.title}
                      className="w-12 h-10 sm:w-16 sm:h-12 object-cover rounded shadow mx-auto"
                    />
                  ) : (
                    <span className="text-gray-400">No Image</span>
                  )}
                </td>
                <td className="py-2 sm:py-3 px-2 sm:px-4">{tip.title}</td>
                <td className="py-2 sm:py-3 px-2 sm:px-4">{tip.category}</td>
                <td className="py-2 sm:py-3 px-2 sm:px-4">
                  {tip.availability}
                </td>
                <td className="py-2 sm:py-3 px-2 sm:px-4 text-center flex justify-center gap-2">
                  <Link to={`/update/${tip._id}`}>
                    <button
                      className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-md text-base sm:text-lg"
                      title="Update"
                    >
                      <FaEdit />
                    </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(tip._id)}
                    className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md text-base sm:text-lg"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {userTips.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No tips shared yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTips;
