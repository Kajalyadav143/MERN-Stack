import React from "react";
import { Outlet } from "react-router-dom";

const PageLayout = () => {
  return (
    <div>
      <h1>Post Details</h1>
      <Outlet />
    </div>
  );
};
export default PageLayout;
