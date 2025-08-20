import React from "react";
// import { Routes, Route } from "react-router-dom";

import Login_Account from "./components/Login_Account";
import CreateAccount from "./components/CreateAccount";
import Login from "./components/Login";
import AccountSetting from "./components/AccountSetting";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login_Account />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account-settings" element={<AccountSetting />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
