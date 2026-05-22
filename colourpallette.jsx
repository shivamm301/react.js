import React, { useState } from "react";

export default function ColorPalette() {
  const [color, setColor] = useState("#0813dcff");

  // Generate Random Hex Color
  const generateColor = () => {
    const hex = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setColor(hex);
  };

  // Copy Color Code
  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    alert(`Copied: ${color}`);
  };

  return (
    <div>
      style=({
        height: "100vh",
        backgroundColor: color,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontFamily: "Arial",
      })
      
      <h1>Color Palette Generator</h1>

      <div>
        style={{
          background: "#fff",
          color: "#0b25d0ff",
          padding: "15px 30px",
          borderRadius: "10px",
          fontSize: "24px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
        onClick={copyToClipboard}
      
        {color}
      </div>

      <button
        onClick={generateColor}
        style={{
          padding: "12px 25px",
          fontSize: "18px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Generate Color
      </button>
    </div>
  );
}