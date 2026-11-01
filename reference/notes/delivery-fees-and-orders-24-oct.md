# Delivery fees missing / no way to pay (24 Oct 2026)

Her report: most shops show no delivery fee anywhere, checkout doesn't add one to the total, and there is no button to pay.

## Cause of "no button to pay" (ours, fixed)
- Hyperzod's checkout footer only shows Place order when signed out, OR a delivery address is chosen (getters.getDeliveryAddress), OR the order type needs no address. It only prices delivery and checks the order (dispatch "validateCart") once an address is chosen.
- Fix (commit 0eed946): without a chosen address our card says "Choose your delivery address" with a purple Choose button.

## Findings (tested signed in, no order placed, test carts emptied)
- Zee Shop (fixed BHD 1), address chosen: delivery_fee 1 applied, Items 5.00 / Delivery fee 1.00 / Total 6.00.
- Ramik Perfumes (no delivery setting): fee 0, not applied → free delivery today.
- store/v1/search gives delivery_data.fee per customer location: number for fixed / slabs / per_unit stores; null for stores with no setting or type "none" (= no fee charged).

## Her decisions and what was done
- Fixed-fee stores: fee in the checkout total straight away; location-priced: once the address is chosen. Edit → back to the store with the cart open (commit 6637695).
- Checkout on the website (computers, 960px+): same cards in Hyperzod's two columns (commit ce8997e).
- "Always ensure their delivery fees show up" + "next to the '30 mins'": storeFee() treats fee null as 0 (Free delivery), falls back to a fixed setting; feeLabel(). Shown on category cards, Home cards and rows, search, store page info card (commit 6167df0).

## Payment
- Tap (payment_mode_id 50) opens Tap's hosted page: Hyperzod's Tap integration, not our files.

## Delivery settings in Hyperzod
- Of the 20 Home stores only 5 have a fee (fixed BHD 1). All: delivery_by "tenant", provider "onro". Stores without a setting show "Free delivery" because that is what checkout charges; setting a fee in Hyperzod updates every card automatically.
