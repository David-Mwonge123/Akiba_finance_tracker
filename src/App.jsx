import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

const Placeholder = ({ title }) => (
  <div className="p-6 lg:p-8">
    <h1 className="text-2xl font-bold">{title}</h1>
    <p className="text-gray-500 mt-2"></p>
  </div>
);
const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-16 lg:pl-64 pb-20 lg:pb-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route
            path="/transactions"
            element={<Placeholder title="Transactions" />}
          />
          <Route path="/budgets" element={<Placeholder title="Budgets" />} />
          <Route path="/goals" element={<Placeholder title="Goals" />} />
          <Route path="/reports" element={<Placeholder title="Reports" />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
