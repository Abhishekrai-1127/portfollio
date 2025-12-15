"use client";

const SVG = ({ icon, ...props }) => {
  switch (icon) {
    // -------------------------------
    // BACKGROUND SVG
    // -------------------------------
    case "background":
      return (
        <svg
          preserveAspectRatio="none"
          data-bbox="0 0 4798 2226"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 4798 2226"
          height={2226}
          width={4798}
          data-type="ugc"
          role="presentation"
          aria-hidden="true"
          aria-label=""
          {...props}
        >
          <g>
            <path
              fill="url(#21e62e70-8b29-4e21-a11d-843f4fcbe8c2_comp-m5cbtutp)"
              d="M4798 0v2226H0V0z"
            />
            <defs fill="none">
              <radialGradient
                gradientTransform="matrix(9.5886 1114.79876 -2399.00126 20.63428 2399 1113)"
                gradientUnits="userSpaceOnUse"
                r={1}
                cy={0}
                cx={0}
                id="21e62e70-8b29-4e21-a11d-843f4fcbe8c2_comp-m5cbtutp"
              >
                <stop stopColor="#0099FF" />
                <stop stopOpacity={0} stopColor="#0099FF" offset={1} />
              </radialGradient>
            </defs>
          </g>
        </svg>
      );
    default:
      return null;
  }
};

export default SVG;