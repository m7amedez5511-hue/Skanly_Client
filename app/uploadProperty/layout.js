import DrawerRight from "../../shared/components/drawerRight";
import React from "react";

const Layout = ({ children }) => {
  return (
    <div dir="rtl" className="min-h-screen flex flex-row bg-gray-50">
      
      {/* Main Content */}
      <main className="flex-1 m-2 p-2 bg-white rounded-lg shadow-md overflow-auto">
        {children}
      </main>

      {/* Right Drawer */}
      <div className="w-[240px] m-2 p-2 bg-white rounded-lg shadow-md hidden lg:block">
        <DrawerRight />
      </div>
    </div>
  );
};

export default Layout;
