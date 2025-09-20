import UsersTable from "./components/UsersTable";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-6">
        🚀 User Dashboard
      </h1>
      <UsersTable />
    </div>
  );
}
