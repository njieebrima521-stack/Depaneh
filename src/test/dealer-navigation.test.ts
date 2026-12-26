import { describe, expect, it } from "vitest";
import { demoInitialState, migrateState } from "@/features/marketplace/operations";
import { dealerRating, isSampleDealer, showcaseDealers } from "@/features/marketplace/dealers";
import { mobileWorkspaceNavigation, workspaceNavigation } from "@/features/marketplace/navigation";

describe("dealer showcase integrity", () => {
  it("reuses the six existing demonstration dealers without duplicates", () => {
    const dealers = showcaseDealers(demoInitialState);
    expect(dealers).toHaveLength(6);
    expect(new Set(dealers.map((d) => d.id)).size).toBe(6);
    expect(dealers.every(isSampleDealer)).toBe(true);
  });
  it("excludes pending, suspended, rejected, unverified and suspended-account dealers", () => {
    const state = structuredClone(demoInitialState);
    state.dealers[0]!.status = "Pending";
    state.dealers[1]!.status = "Suspended";
    state.dealers[2]!.status = "Rejected";
    state.dealers[3]!.verified = false;
    state.users.push({
      id: "blocked",
      dealerId: state.dealers[4]!.id,
      role: "Dealer",
      name: "Sample",
      status: "Suspended",
    });
    expect(showcaseDealers(state).map((d) => d.id)).toEqual([state.dealers[5]!.id]);
  });
  it("never displays invented seed ratings, including older persisted demo profiles", () => {
    const state = structuredClone(demoInitialState);
    delete state.dealers[0]!.isSample;
    const reloaded = migrateState(state);
    expect(isSampleDealer(reloaded.dealers[0]!)).toBe(true);
    expect(dealerRating(reloaded.dealers[0])).toBeNull();
  });
  it("shows only actual numeric ratings on non-sample records", () => {
    const dealer = {
      ...demoInitialState.dealers[0]!,
      id: "non-sample",
      isSample: false,
      contact: "",
      description: "",
      rating: "4.7",
    };
    expect(dealerRating(dealer)).toBe("4.7");
    for (const rating of ["", "New", "0", "6", "NaN"])
      expect(dealerRating({ ...dealer, rating })).toBeNull();
  });
});
describe("role-specific primary navigation", () => {
  it("routes mechanic Spare Parts to requests, not marketplace search", () => {
    expect(
      mobileWorkspaceNavigation("mechanic").map(([label, section]) => [label, section]),
    ).toEqual([
      ["Home", "dashboard"],
      ["Spare Parts", "requests"],
      ["Sell Part", "sell-part"],
      ["Services", "bookings"],
      ["Account", "profile"],
    ]);
  });
  it("preserves the dealer primary destinations and secondary tools", () => {
    expect(mobileWorkspaceNavigation("dealer").map(([label]) => label)).toEqual([
      "Home",
      "Inventory",
      "Add Part",
      "Orders",
      "Account",
    ]);
    expect(workspaceNavigation["dealer"]?.map((item) => item.section)).toEqual(
      expect.arrayContaining(["requests", "offers", "fulfilment", "store", "notifications"]),
    );
  });
  it("keeps delivery navigation free of shopping and selling destinations", () => {
    expect(mobileWorkspaceNavigation("delivery").map(([label]) => label)).toEqual([
      "Home",
      "Assigned Deliveries",
      "Delivery History",
      "Notifications",
      "Account",
    ]);
    expect(workspaceNavigation["delivery"]?.map((item) => item.section)).toEqual(
      expect.arrayContaining(["available", "active", "earnings", "settings"]),
    );
  });
  it("resolves every workspace primary destination to an existing workspace section", () => {
    for (const role of ["mechanic", "dealer", "delivery", "admin"]) {
      for (const [, section] of mobileWorkspaceNavigation(role)) {
        if (section !== "sell-part")
          expect(workspaceNavigation[role]?.some((item) => item.section === section)).toBe(true);
      }
    }
  });
});
