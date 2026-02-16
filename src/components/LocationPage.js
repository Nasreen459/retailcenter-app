import { motion } from "framer-motion";
import "../styles/location.css";

function LocationPage() {
  return (
    <div className="location-wrapper">

      {/* Header */}
      <div className="header">
        <div className="logo">
          <h2>RetailCenter</h2>
          <span>Your Smart Shopping Partner</span>
        </div>

        <button className="location-btn">
          📍 Location
        </button>
      </div>

      {/* Main Card */}
      <motion.div
        className="location-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="title">📍 Set Your Location</h2>
        <p className="subtitle">
          Set your location to browse products available in your area
        </p>

        {/* Current Location Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="primary-btn"
        >
          🎯 Use My Current Location
        </motion.button>

        <div className="divider">OR</div>

        {/* Search Location */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search location or area..."
          />
          <button>Search</button>
        </div>

        {/* Map Placeholder */}
        <div className="map-box">
          <p>🗺 Map will appear here</p>
        </div>

        <p className="delivery-text">
          Circle: Delivery Area <br />
          Click on map to place pin. Address & pincode auto-fill.
        </p>

        <button className="confirm-btn">
          Confirm Location
        </button>

      </motion.div>

    </div>
  );
}

export default LocationPage;