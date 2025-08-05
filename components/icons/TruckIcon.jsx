const TruckIcon = ({
    width = 16,
    height = 16,
    fill = '#111111',
    className,
  }) => {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 24 24"
        fill={fill}
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path d="M3 4H15V14H3V4Z" />
        <path d="M16 8H20L22 12V14H16V8Z" />
        <circle cx="7.5" cy="18.5" r="1.5" />
        <circle cx="17.5" cy="18.5" r="1.5" />
      </svg>
    );
  };
  
  export default TruckIcon;
  