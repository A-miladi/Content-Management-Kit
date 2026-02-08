import BurgerMenu from "@/components/ui/Icons/BurgerMenu";
import React from "react";

function MobileMenuItem() {
  return (
    <div className="lg:hidden">
      <BurgerMenu color="#000" size={32} />
    </div>
  );
}

export default MobileMenuItem;
