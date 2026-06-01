import { useState } from "react";

function LeadForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Demo Request Submitted 🚀");

    setFormData({
      name: "",
      email: "",
      company: "",
    });
  };

  return (
    <div className="lead-form">
      <h2>Request Demo</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />

        <input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) =>
            setFormData({
              ...formData,
              email: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Company Name"
          value={formData.company}
          onChange={(e) =>
            setFormData({
              ...formData,
              company: e.target.value,
            })
          }
        />

        <button type="submit">
          Submit Request
        </button>
      </form>
    </div>
  );
}

export default LeadForm;