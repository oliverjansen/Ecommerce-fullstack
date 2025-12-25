import React from "react";

export const HeaderLayout = ({ children, className = "" }) => (
  <div className={`bg-white grid grid-cols-1 gap-6 mx-auto my-16 ${className}`}>
    {children}
  </div>
);

export const BodyLayout = ({ children, className = "" }) => (
  <div className={`bg-white grid grid-cols-1 gap-6 container mx-auto ${className}`}>
    {children}
  </div>
);