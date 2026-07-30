// Import ToggleButton component and dataFake type from respective files
import { getTotalFollowers } from "../../api/api";
import type { dataFake } from "../../api/api";
import { ToggleButton } from "../ToggleButton";
// Import styles for this component
import "./styles.scss";

// Define Props interface for Header component
type Props = {
  data: dataFake[];
}

// Define Header component with Props as parameter
export function Header({data}: Props) {
  // If data is empty, return null
  if (data.length === 0) {
    return null;
  }

  // Render Header component
  return (
    <div id="container-header">
      {/* Render title and total followers */}
      <div id="title-container">
        <h1>Social Media Dashboard</h1>
        <span>Total Followers: {getTotalFollowers(data)}</span>
      </div>

      {/* Render toggle button and theme color */}
      <div id="toggle-container">
        <span id="theme-color">Dark Theme</span>
        <ToggleButton />
      </div>
    </div>
  );
}
