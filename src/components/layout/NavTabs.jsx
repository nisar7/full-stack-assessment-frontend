import React from "react";
import { Nav, NavItem, NavLink } from "reactstrap";

const NavTabs = ({ activeTab, setActiveTab }) => {
  return (
    <Nav tabs className="justify-content-center mb-4">
      <NavItem>
        <NavLink
          active={activeTab === "listing"}
          onClick={() => setActiveTab("listing")}
          style={{ cursor: "pointer" }}
        >
          Product Listing
        </NavLink>
      </NavItem>
      <NavItem>
        <NavLink
          active={activeTab === "history"}
          onClick={() => setActiveTab("history")}
          style={{ cursor: "pointer" }}
        >
          Order History
        </NavLink>
      </NavItem>
    </Nav>
  );
};

export default NavTabs;
