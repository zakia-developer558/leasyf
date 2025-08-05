import * as React from "react";
const SVGComponent = (props) => (
  <svg
    width={8}
    height={8}
    viewBox="0 0 8 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width={8} height={8} rx={4} fill="#AB570A" />
  </svg>
);
export default SVGComponent;