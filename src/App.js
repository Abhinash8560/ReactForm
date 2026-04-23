import "./styles.css";
import { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    country: "",
    gender: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updatedData = {
        ...prev,
        [name]: value,
      };

      console.log(updatedData); // all selected values in console
      return updatedData;
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData); // final submitted data

    setFormData({
      name: "",
      email: "",
      contact: "",
      country: "",
      gender: "",
    });
  };

  return (
    <div className="App">
      <h1>Form</h1>
      <form onSubmit={handleSubmit}>
        <div className="formInput">
          <label>
            Enter Your Name:
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </label>

          <label>
            Enter Your Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </label>

          <label>
            Contact No:
            <input
              type="number"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
            />
          </label>

          <label>
            Choose country:
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
            >
              <option value="">Select :</option>
              <option>India</option>
              <option>Sri Lanka</option>
              <option>Israel</option>
              <option>America</option>
              <option>Russia</option>
            </select>
          </label>
        </div>

        <div className="genderBox">
          <label>
            Enter Your Gender:
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />
            Female
          </label>
        </div>
        <button type="submit">submit</button>
      </form>
    </div>
  );
}
