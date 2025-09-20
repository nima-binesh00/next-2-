import React from "react";

export default function page({ params }) {
  const { item } = params;
  return (
    <div >
      <h1>Product Details</h1>
      <p>Product ID: {item}</p>
    </div>
  );
}
