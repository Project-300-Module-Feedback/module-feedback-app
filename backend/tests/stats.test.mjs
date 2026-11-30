import { describe, test, expect } from "vitest";
import { average, getStats, getRatingCounts } from "../utils/stats.mjs";

// the review from the dashboard screenshot (Advanced Database Concepts, 1 review)
const oneReview = [
  { overall: 4, teaching: 5, content: 2, assessmentFairness: 4, hoursPerWeek: 15, recommend: true },
];

// 3 made up reviews to check the averages and rounding
const threeReviews = [
  { overall: 5, teaching: 4, content: 5, assessmentFairness: 4, hoursPerWeek: 8, recommend: true },
  { overall: 4, teaching: 4, content: 3, assessmentFairness: 4, hoursPerWeek: 15, recommend: true },
  { overall: 4, teaching: 2, content: 4, assessmentFairness: 3, hoursPerWeek: 8, recommend: false },
];

describe("dashboard with 1 review (the screenshot)", () => {
  const stats = getStats(oneReview);

  test("overall is 4", () => {
    expect(stats.overall).toBe(4);
  });

  test("teaching is 5", () => {
    expect(stats.teaching).toBe(5);
  });

  test("content is 2", () => {
    expect(stats.content).toBe(2);
  });

  test("assessment fairness is 4", () => {
    expect(stats.assessmentFairness).toBe(4);
  });

  test("would recommend is 100%", () => {
    expect(stats.recommendPercent).toBe(100);
  });

  test("study hours per week is 15", () => {
    expect(stats.hoursPerWeek).toBe(15);
  });

  test("only the 4 star bar has a review", () => {
    expect(getRatingCounts(oneReview)).toEqual([
      { rating: 5, count: 0 },
      { rating: 4, count: 1 },
      { rating: 3, count: 0 },
      { rating: 2, count: 0 },
      { rating: 1, count: 0 },
    ]);
  });
});

describe("dashboard with 3 reviews", () => {
  const stats = getStats(threeReviews);

  test("overall is the average rounded to 1 decimal", () => {
    // (5 + 4 + 4) / 3 = 4.333 -> 4.3
    expect(stats.overall).toBe(4.3);
  });

  test("teaching rounds down", () => {
    // (4 + 4 + 2) / 3 = 3.333 -> 3.3
    expect(stats.teaching).toBe(3.3);
  });

  test("assessment fairness rounds up", () => {
    // (4 + 4 + 3) / 3 = 3.667 -> 3.7
    expect(stats.assessmentFairness).toBe(3.7);
  });

  test("would recommend is 67%", () => {
    // 2 out of 3 said yes = 66.7% -> 67
    expect(stats.recommendPercent).toBe(67);
  });

  test("study hours is the average of the saved numbers", () => {
    // (8 + 15 + 8) / 3 = 10.33 -> 10.3
    expect(stats.hoursPerWeek).toBe(10.3);
  });

  test("the star bars add up to the number of reviews", () => {
    const counts = getRatingCounts(threeReviews);
    const total = counts.reduce((sum, item) => sum + item.count, 0);
    expect(total).toBe(3);
  });
});

describe("edge cases", () => {
  test("no reviews gives null, not 0", () => {
    const stats = getStats([]);
    expect(stats.overall).toBeNull();
    expect(stats.recommendPercent).toBeNull();
  });

  test("nobody recommends it gives 0%", () => {
    const stats = getStats([{ overall: 2, recommend: false }, { overall: 1, recommend: false }]);
    expect(stats.recommendPercent).toBe(0);
  });

  test("a missing value is skipped", () => {
    // the middle review didn't fill in hours
    expect(average([{ hoursPerWeek: 10 }, {}, { hoursPerWeek: 20 }], "hoursPerWeek")).toBe(15);
  });
});