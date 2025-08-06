// WCAG FXES
// CRITICAL WCAG FIX: Added aria-label to <main> for screen reader clarity

import React from "react";
import WideColorfulScrollbar from "../WideColorfulScrollbar";

const Layout = ({ children }) => {
  return (
    <>
      <WideColorfulScrollbar />
      {/* CRITICAL WCAG FIX: Provide a label for the <main> landmark */}
      <main aria-label="Main content">{children}</main>
    </>
  );
};

export default Layout;
