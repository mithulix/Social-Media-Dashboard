// Import the data type and social platform SVG icons
import type { dataFake } from "../../api/api";
import { ReactComponent as DownSvg } from "../../assets/icon-down.svg";
import { ReactComponent as UpSvg } from "../../assets/icon-up.svg";
import { ReactComponent as FacebookSvg } from "../../assets/icon-facebook.svg";
import { ReactComponent as InstagramSvg } from "../../assets/icon-instagram.svg";
import { ReactComponent as TwitterSvg } from "../../assets/icon-twitter.svg";
import { ReactComponent as YoutubeSvg } from "../../assets/icon-youtube.svg";
// Import the styles for this component
import "./styles.scss";

// Define the shape of the props that this component accepts
type Props = {
  borderTheme?: string;
  data: dataFake;
};

// This function takes a string representing a social media platform
// and returns the corresponding SVG icon for that platform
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

// This is the main component that renders the followers card
export function FollowersCard({ borderTheme, data }: Props) {
  // If no data is provided, return null
  if (!data) {
    return null;
  }

  return (
    // Render the followers card using the provided data
    <div id="followers-card-container">
      <hr className={borderTheme} />
      <div id="followers-card-content" className="center">
        <div id="header-card-followers" className="center">
          {/* Render the SVG icon for the social media platform */}
          {iconSvg(data.type)}
          {/* Render the nickname of the platform */}
          <span>{data.nickname}</span>
        </div>

        <div id="center-card-followers" className="center">
          {/* Render the followers count */}
          <strong>
            {data.followers}
          </strong>
          {/* Render "subscribers" if the platform is YouTube, "followers" otherwise */}
          <span>{data.type === "youtube" ? "subscribers" : "followers"}</span>
        </div>

        <div
          id="footer-card-followers"
          // Set the class of the card based on whether the count has gone up or down
          className={data.status ? "green-status" : "red-status"}
        >
          {/* Render the up or down SVG icon depending on the status */}
          {data.status ? <UpSvg /> : <DownSvg />}
          {/* Render the followers overview */}
          <span>{data.followersOverview}</span>
          {/* Render the string "Today" */}
          <span>Today</span>
        </div>
      </div>
    </div>
  );
}
