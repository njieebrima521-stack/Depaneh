import { initialDealers, type Dealer, type DemoState } from "./data";

// Older saved demo records predate the explicit sample marker.
export function isSampleDealer(dealer: Dealer) {
  return (
    dealer.isSample === true ||
    initialDealers.some((seed) => seed.id === dealer.id) ||
    /sample|demonstration/i.test(`${dealer.contact} ${dealer.description}`)
  );
}

export function dealerRating(dealer: Dealer | undefined) {
  if (!dealer || isSampleDealer(dealer) || !dealer.rating.trim()) return null;
  const rating = Number(dealer.rating);
  return Number.isFinite(rating) && rating > 0 && rating <= 5 ? dealer.rating : null;
}

export function showcaseDealers(state: DemoState) {
  return state.dealers.filter(
    (dealer) =>
      dealer.verified &&
      dealer.status === "Approved" &&
      !state.users.some((user) => user.dealerId === dealer.id && user.status === "Suspended"),
  );
}
