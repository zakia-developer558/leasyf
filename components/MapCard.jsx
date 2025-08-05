import React from "react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "300px",
  borderRadius: "12px",
  overflow: "hidden",
  minWidth: "320px",
  maxWidth: "448px",
  borderRadius:"12px"
  
};

const MapCard = ({ coordinates, address }) => {
  // Google Maps expects lat,lng (not lng,lat)
  if (!coordinates || coordinates.length !== 2) {
    return <div className="text-gray-400">No map data available</div>;
  }
  const [lng, lat] = coordinates;
  const center = { lat, lng };

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyCNe-N-9w2Gkhfx5-OQ0s6bX21OuQAE9fM",
  });

  if (!isLoaded) {
    return <div>Loading map...</div>;
  }

  return (
    <div className="w-full max-w-[400px] min-w-[320px] rounded-lg overflow-hidden border shadow-md mt-10"  style={{ height: "300px" }}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={15}
      >
        <Marker position={center} />
      </GoogleMap>
     
    </div>
  );
};

export default React.memo(MapCard);
