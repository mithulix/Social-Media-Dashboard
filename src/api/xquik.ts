import type { dataFake, fakeOverviewData } from "./api";

type MetricValue = number | string;

export type XquikPostRow = {
  id?: string;
  tweet_id?: string;
  likes?: MetricValue;
  like_count?: MetricValue;
  likeCount?: MetricValue;
  replies?: MetricValue;
  reply_count?: MetricValue;
  replyCount?: MetricValue;
  retweets?: MetricValue;
  retweet_count?: MetricValue;
  retweetCount?: MetricValue;
  quotes?: MetricValue;
  quote_count?: MetricValue;
  quoteCount?: MetricValue;
  bookmarks?: MetricValue;
  bookmark_count?: MetricValue;
  bookmarkCount?: MetricValue;
  impressions?: MetricValue;
  view_count?: MetricValue;
  viewCount?: MetricValue;
};

type XquikTotals = {
  likes: number;
  replies: number;
  retweets: number;
  quotes: number;
  bookmarks: number;
  views: number;
};

type XquikMetricKey = Exclude<keyof XquikPostRow, "id" | "tweet_id">;

function numericValue(value: MetricValue | undefined): number {
  const parsed =
    typeof value === "string" ? Number(value.replace(/,/g, "")) : value;

  return typeof parsed === "number" &&
    Number.isFinite(parsed) &&
    parsed > 0
    ? parsed
    : 0;
}

function firstNumber(
  row: XquikPostRow,
  keys: readonly XquikMetricKey[]
): number {
  for (const key of keys) {
    if (row[key] !== undefined) {
      return numericValue(row[key]);
    }
  }

  return 0;
}

export function normalizeXquikRows(
  rows: readonly XquikPostRow[]
): {
  followers: dataFake[];
  overview: fakeOverviewData[];
} {
  const totals = rows.reduce<XquikTotals>(
    (accumulator, row) => {
      accumulator.likes += firstNumber(row, [
        "likeCount",
        "like_count",
        "likes"
      ]);
      accumulator.replies += firstNumber(row, [
        "replyCount",
        "reply_count",
        "replies"
      ]);
      accumulator.retweets += firstNumber(row, [
        "retweetCount",
        "retweet_count",
        "retweets"
      ]);
      accumulator.quotes += firstNumber(row, [
        "quoteCount",
        "quote_count",
        "quotes"
      ]);
      accumulator.bookmarks += firstNumber(row, [
        "bookmarkCount",
        "bookmark_count",
        "bookmarks"
      ]);
      accumulator.views += firstNumber(row, [
        "viewCount",
        "view_count",
        "impressions"
      ]);

      return accumulator;
    },
    {
      likes: 0,
      replies: 0,
      retweets: 0,
      quotes: 0,
      bookmarks: 0,
      views: 0
    }
  );

  const engagement =
    totals.likes +
    totals.replies +
    totals.retweets +
    totals.quotes +
    totals.bookmarks;
  const percent =
    totals.views > 0 ? Math.round((engagement / totals.views) * 100) : 0;

  return {
    followers: [
      {
        id: "xquik",
        nickname: "Xquik",
        followers: totals.views,
        followersOverview: rows.length,
        type: "twitter",
        metricLabel: "views",
        overviewLabel: "Posts"
      }
    ],
    overview: [
      {
        id: "xquik-engagement",
        title: "Engagements",
        total: engagement,
        percent,
        type: "twitter"
      }
    ]
  };
}
