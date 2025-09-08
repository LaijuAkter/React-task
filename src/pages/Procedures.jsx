import { useState, useMemo } from "react";
import Modal from "../components/Modal";
import ProcedureForm from "../components/ProcedureForm";

export default function Procedures() {
  const [procedures, setProcedures] = useState([
    { id: 1, patient: "Laiju Akter", surgery: "Head", surgeon: "Dr.AL Amin", date: "2025-09-08" },
    { id: 2, patient: "Sayma AKter", surgery: "Foot", surgeon: "Dr. Farjana", date: "2025-09-05" },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [editingProcedure, setEditingProcedure] = useState(null);
  const [search, setSearch] = useState("");

  const handleSave = (formData) => {
    if (editingProcedure) {
      setProcedures(
        procedures.map((p) => (p.id === editingProcedure.id ? { ...p, ...formData } : p))
      );
    } else {
      setProcedures([...procedures, { ...formData, id: Date.now() }]);
    }
    setShowModal(false);
    setEditingProcedure(null);
  };

  const handleEdit = (procedure) => {
    setEditingProcedure(procedure);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure to delete?")) {
      setProcedures(procedures.filter((p) => p.id !== id));
    }
  };

  const filteredProcedures = useMemo(() => {
    if (!search) return procedures;
    return procedures.filter(
      (p) =>
        p.patient.toLowerCase().includes(search.toLowerCase()) ||
        p.surgery.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, procedures]);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Surgical Procedures</h2>

      {/* Search + Add Button */}
      <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4">
        <input
          type="text"
          placeholder="Search by Patient or Surgery"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-1/3 transition"
        />
        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg shadow-md hover:from-blue-600 hover:to-blue-700 transition duration-300"
        >
          Add Procedure
        </button>
      </div>

      {/* Procedures Table */}
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg">
          <thead className="bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-200 uppercase text-sm font-medium">
            <tr>
              <th className="py-3 px-6 border-b">ID</th>
              <th className="py-3 px-6 border-b">Patient</th>
              <th className="py-3 px-6 border-b">Surgery</th>
              <th className="py-3 px-6 border-b">Surgeon</th>
              <th className="py-3 px-6 border-b">Date</th>
              <th className="py-3 px-6 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProcedures.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500 dark:text-gray-300">
                  No procedures found
                </td>
              </tr>
            )}
            {filteredProcedures.map((p, index) => (
              <tr
                key={p.id}
                className={`text-center border-b dark:border-gray-600 ${
                  index % 2 === 0 ? "bg-gray-50 dark:bg-gray-700" : "bg-white dark:bg-gray-800"
                } hover:bg-blue-50 dark:hover:bg-gray-600 transition`}
              >
                <td className="py-3 px-6">{p.id}</td>
                <td className="py-3 px-6">{p.patient}</td>
                <td className="py-3 px-6">{p.surgery}</td>
                <td className="py-3 px-6">{p.surgeon}</td>
                <td className="py-3 px-6">{p.date}</td>
                <td className="py-3 px-6 flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded-md shadow hover:bg-yellow-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md shadow hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <Modal
          onClose={() => {
            setShowModal(false);
            setEditingProcedure(null);
          }}
        >
          <ProcedureForm
            procedure={editingProcedure}
            onSave={handleSave}
            onCancel={() => {
              setShowModal(false);
              setEditingProcedure(null);
            }}
          />
        </Modal>
      )}
    </div>
  );
}
