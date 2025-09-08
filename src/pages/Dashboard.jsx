export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl transition">
          <h3 className="font-semibold text-lg">Total Procedures</h3>
          <p className="text-3xl mt-2">24</p>
        </div>
        <div className="p-6 bg-yellow-500 text-white rounded-xl shadow-lg hover:shadow-xl transition">
          <h3 className="font-semibold text-lg">Pending Surgeries</h3>
          <p className="text-3xl mt-2">5</p>
        </div>
        <div className="p-6 bg-green-600 text-white rounded-xl shadow-lg hover:shadow-xl transition">
          <h3 className="font-semibold text-lg">Completed Surgeries</h3>
          <p className="text-3xl mt-2">19</p>
        </div>
      </div>
    </div>
  );
}
