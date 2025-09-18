import React from "react";
import Header from "@/components/ui/header";

const Dashboard = () => {
  return (
    <div className="flex flex-col items-center min-h-screen bg-[#dedede]">
      <Header />

      <div className="flex flex-col flex-1 items-center justify-center mb-20">
        <h2 className="text-black font-extrabold text-4xl mb-4">
          Dashboard
        </h2>
        <p className="text-2xl font-bold mb-6 text-[#9a9a9a]">
          This is the admin dashboard
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
