import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./components/Login";
import SignupPage from "./components/Signup";
import DashboardLayout from "./components/DashboardLayout";
import { EquityPanel } from "./components/EquityPanel";
import { FixedIncomePanel } from "./components/FixedIncome";
import { PortfolioTransactions } from "./components/CashPanel";
import Dashboard from "./components/Dashboard";
import MutualFunds from "./components/MutualFund";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth routes */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Dashboard layout */}
        <Route path="/" element={<DashboardLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="equity" element={<EquityPanel />} />
          <Route path="fixed-income" element={<FixedIncomePanel/>}/>
          <Route path="cash" element={<PortfolioTransactions/>}/>
          <Route path="mutual-funds" element={<MutualFunds/>}/>
        </Route>
        <Route
          path="*"
          element={<h1 className="text-center text-white mt-10">404 - Page Not Found</h1>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
