import { useState, useEffect } from "react";

export default function ProcedureForm({ procedure, onSave, onCancel }) {
  const [form, setForm] = useState({
    patient: "",
    surgery: "",
    surgeon: "",
    date: "",
  });

  useEffect(() => {
    if (procedure) setForm({ ...procedure });
  }, [procedure]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patient || !form.surgery || !form.surgeon || !form.date) {
      alert("Please fill all fields");
      return;
    }
    onSave(form);
    setForm({ patient: "", surgery: "", surgeon: "", date: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
        {procedure ? "Edit Procedure" : "Add New Procedure"}
      </h3>
      <input
        type="text"
        name="patient"
        value={form.patient}
        onChange={handleChange}
        placeholder="Patient Name"
        className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <select
        name="surgery"
        value={form.surgery}
        onChange={handleChange}
        className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        required
      >
        <option value="">Select Surgery Type</option>
        <option value="Appendectomy">Appendectomy</option>
        <option value="Bypass">Bypass</option>
        <option value="Cataract">Cataract</option>
        <option value="Hernia Repair">Hernia Repair</option>
        <option value="Gallbladder Removal">Gallbladder Removal</option>
      </select>
      <input
        type="text"
        name="surgeon"
        value={form.surgeon}
        onChange={handleChange}
        placeholder="Surgeon Name"
        className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
      <div className="flex justify-end gap-3 mt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg shadow hover:bg-gray-400 dark:hover:bg-gray-600 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
        >
          Save
        </button>
      </div>
    </form>
  );
}
