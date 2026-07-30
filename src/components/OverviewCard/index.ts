import { ReactComponent as DownSvg } from "../../assets/icon-down.svg";
import { ReactComponent as UpSvg } from "../../assets/icon-up.svg";
import { ReactComponent as FacebookSvg } from "../../assets/icon-facebook.svg";
import { ReactComponent as InstagramSvg } from "../../assets/icon-instagram.svg";
import { ReactComponent as TwitterSvg } from "../../assets/icon-twitter.svg";
import { ReactComponent as YoutubeSvg } from "../../assets/icon-youtube.svg";
import type { fakeOverviewData } from "../../api/api";

import "./styles.scss";

// Define the type for the props passed to this component
type Props = {
  data: fakeOverviewData;
};

// Define the OverviewCard component
export function OverviewCard({ data }: Props) {
  // If there's no data passed to the component, return null
  if (!data) {
    return null;
  }

  const statusClass =
    data.status === undefined
      ? undefined
      : data.status
        ? "green-status"
        : "red-status";

  // Helper function to render the appropriate SVG icon based on the type of social media
  function iconSvg(type: string) {
    switch (type) {
      case "instagram":
        return <InstagramSvg />;
      case "facebook":
        return <FacebookSvg />;
      case "youtube":
        return <YoutubeSvg />;
      default:
        return <TwitterSvg />;
    }
  }

  // Render the component
  return (
    <div id="overview-card-container">
      <div id="left-content" className="align-content">
        <span>{data.title}</span>
        <strong>{data.total}</strong>
      </div>
      <div id="right-content" className="align-content">
        {/* Render the appropriate SVG icon */}
        {iconSvg(data.type)}
        <div
          id="percent-overview"
          // Apply a class based on the status
          className={statusClass}
        >
          {/* Render a trend only when the data includes one */}
          {data.status === undefined
            ? null
            : data.status
              ? <UpSvg />
              : <DownSvg />}
          <span id="margin-left">{data.percent}</span>
          <span>%</span>
        </div>
      </div>
    </div>
  );
}
