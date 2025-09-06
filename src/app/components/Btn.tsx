import React, { ReactNode } from "react";

type BtnProps = {
  children: ReactNode;
  onClickHandler: () => void;
};

function Btn({ children, onClickHandler }: BtnProps) {
  return (
    <button
      className="p-2 bg-blue-500 text-white rounded"
      style={{
        marginLeft: "0.5rem",
        cursor: "pointer",
        padding: "0.5rem 1rem",
      }}
      onClick={onClickHandler}
    >
      {children}
    </button>
  );
}

export default Btn;
