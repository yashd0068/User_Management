import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
  });

  // Fetch user data by ID
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`http://localhost:5000/api/contacts/${id}`, { /// done to contact from user
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error("Failed to fetch user");

        const data = await response.json();
        setFormData(data);
      } catch (err) {
        console.error("Error fetching user:", err);
        alert("Error fetching user details. Please login again.");
        navigate("/login");
      }
    };

    fetchUser();
  }, [id, navigate]);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:5000/api/contacts/${id}`, { /// changed
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to update user");

      const result = await response.json();
      alert(result.message || "User updated successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Failed to update user!");
    }
  };

  
  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100 flex flex-col items-center p-6">
      {/* Header Section */}
      <div className="flex justify-between w-full max-w-4xl mb-10 items-center">
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-wide">
          Edit User
        </h1>
        <div className="flex gap-3">
          <Link
            to="/"
            className="bg-gradient-to-r from-green-400 to-green-600 text-white px-5 py-2 rounded-lg shadow-md hover:scale-105 transition-transform duration-200 font-medium"
          >
            View User List
          </Link>

          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-red-400 to-red-600 text-white px-5 py-2 rounded-lg shadow-md hover:scale-105 transition-transform duration-200 font-medium"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Edit Form Card */}
      <div className="bg-white/80 backdrop-blur-xl border border-gray-200 p-8 rounded-2xl w-full max-w-md shadow-xl hover:shadow-2xl transition-all duration-300">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Contact Number
            </label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Enter contact number"
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address"
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white py-2 rounded-lg shadow-md hover:scale-[1.03] transition-transform duration-200 font-semibold"
          >
             Update User
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditUser;
