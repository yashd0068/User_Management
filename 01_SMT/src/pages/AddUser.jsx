import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";

function AddUser() {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email format").required("Email is required"),
    contact: Yup.string()
      .matches(/^[0-9]{10}$/, "Contact must be a 10-digit number")
      .required("Contact is required"),
    address: Yup.string().optional(),
  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      alert(data.message || "Contact added successfully!");
      resetForm();
      navigate("/");
    } catch (error) {
      console.error("Error adding contact:", error);
      alert("Failed to add contact.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-50 flex flex-col items-center p-6">
      {/* Top Header */}
      <div className="flex justify-between w-full max-w-3xl mb-8 items-center">
        <h1 className="text-3xl font-bold text-gray-800">Add New Contact</h1>
        <div className="flex gap-3">
          <Link
            to="/"
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
          >
            Home 
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow-lg border border-gray-200 p-8 rounded-2xl w-full max-w-md hover:shadow-xl transition">
        <Formik
          initialValues={{ name: "", email: "", contact: "", address: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form className="space-y-5">
              <div>
                <label className="block font-medium text-gray-700 mb-1">Name</label>
                <Field
                  name="name"
                  type="text"
                  placeholder="Enter full name"
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-1">Email</label>
                <Field
                  name="email"
                  type="email"
                  placeholder="Enter email address"
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-1">Contact</label>
                <Field
                  name="contact"
                  type="text"
                  placeholder="Enter 10-digit phone number"
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <ErrorMessage name="contact" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block font-medium text-gray-700 mb-1">Address</label>
                <Field
                  name="address"
                  as="textarea"
                  placeholder="Enter address (optional)"
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Add Contact
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default AddUser;
