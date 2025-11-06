import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const [contacts, setContacts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/contacts", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setContacts(data);
      } catch (err) {
        console.error("Error fetching contacts:", err);
        // alert("Session expired or unauthorized. Please login again.");
        navigate("/login");
      }
    };

    fetchContacts();
  }, [navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/contacts/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const result = await response.json();
      alert(result.message);
      setContacts(contacts.filter((c) => c.contact_id !== id));
    } catch (error) {
      console.error("Error deleting contact:", error);
      alert("Failed to delete contact or unauthorized.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 flex flex-col items-center p-6 font-[Inter]">
      {/* Header */}
      <header className="flex justify-between items-center w-full max-w-6xl mb-8 bg-white/60 backdrop-blur-md rounded-xl px-6 py-4 shadow-md">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">
          Welcome to <span className="text-blue-600">Contact Dashboard</span>
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium shadow transition-transform transform hover:scale-105"
        >
          Logout
        </button>
      </header>

      {/* Add Contact Button */}
      <div className="w-full max-w-6xl flex justify-end mb-4">
        <Link
          to="/add"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-200"
        >
          Add New Contact
        </Link>
      </div>

      {/* Table */}
      <div className="w-full max-w-6xl bg-white/70 backdrop-blur-md rounded-xl shadow-2xl overflow-hidden border border-gray-200">
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-blue-200 to-indigo-300 text-gray-800 uppercase text-sm font-semibold tracking-wider">
              <th className="py-4 px-6 text-left">Name</th>
              <th className="py-4 px-6 text-left">Email</th>
              <th className="py-4 px-6 text-left">Contact</th>
              <th className="py-4 px-6 text-left">Address</th>
              <th className="py-4 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-8 text-gray-500 italic text-lg"
                >
                  No contacts found. Add your first contact!
                </td>
              </tr>
            ) : (
              contacts.map((contact) => (
                <tr
                  key={contact.contact_id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-4 px-6 font-medium text-gray-900">
                    {contact.name}
                  </td>
                  <td className="py-4 px-6 text-gray-700">{contact.email}</td>
                  <td className="py-4 px-6 text-gray-700">{contact.contact}</td>
                  <td className="py-4 px-6 text-gray-700">
                    {contact.address || "—"}
                  </td>
                  <td className="py-4 px-6 text-center flex justify-center gap-3">
                    <Link
                      to={`/edit/${contact.contact_id}`}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1.5 rounded-lg shadow-md font-medium transition transform hover:scale-105"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(contact.contact_id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg shadow-md font-medium transition transform hover:scale-105"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <footer className="mt-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} Contact Management System — Built by{" "}
        <span className="font-semibold text-blue-600">Yash Dubey</span>
      </footer>
    </div>
  );
}

export default Home;
