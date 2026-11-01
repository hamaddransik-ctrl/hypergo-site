# Quick checkout (24 Oct 2026)

Her ask (with a paper sketch): make ordering very simple, instant and quick. Notes: (1) "You may also like" only at the end, (2) pictures flash while loading → preload, (3) fewer steps, (4) tip "needs to be less" (she will decide the details). App and website both.

## Findings (Hyperzod internals)
- The full "You May Also Like" PAGE before checkout = Hyperzod's checkout journey (.checkout-journey-sheet), on when bootSettings.recommendations.similar_items.last_minute is true (Utils module).
- Hyperzod has a phone cart (cart-sidepanel, .scheme-cart-panel) that goes straight to checkout: commit("sidePanel",["cart",true]) after setSelectedCart. It has no note field.
- Recommendations: dispatch("getSimilarItems",{tenant_id: getTenantByDomain.id, merchant_id, n, location:"last_minute", products:[{product_id, product_price}]}).
- Add simple product: dispatch("addToCart",[{merchant_id, product_id:_id, item_image_url, product_name, quantity, product_price, product_options:[], sub_total_amount, unit, is_recommended_product:true}, "inc", qty, merchant, null, product, null, {getSimilarItems:false}]).
- Delivery address: state.Address.deliveryAddress (address_type, custom_address_type, building, address, location_lat_lon [lat, lon]). Change = commit("sidePanel",["addressList",true]).
- Map: Hyperzod boot has a Mapbox key (api_keys.map_keys.mapbox); we use Mapbox raster tiles (x/y only, never the address in a URL) + our pin; attribution shown.
- Checkout numbers: state.Cart.selectedCart has sub_total_amount, delivery_fee + is_delivery_fee_applied, tax, delivery_tax, tip_amount, discount_amount, total_amount, cart_items[], payment_mode_id.
- Tip chosen = tip button gets class tw-border-black. Tapping again removes the tip.
- Payment: clicking .payment-method selects it (payment_mode_id, Tap = 50).
- global-footer.css rules with 3 ids (html body #app #checkout :is(...)) and Hyperzod's radio ring/dot need #app#app to override.
- Order placed: Hyperzod sets setOrderSuccess → 2.5 s success animation → order-success-page /:lang/order/success/:order_id (getters.getViewOrder).

## Built (phones + app, later website computers)
- Checkout order (a56c5f4), cart sheet + journey off + checkout top (9619ca7), website drag-to-scroll (71daf91), own View cart bar #hgn-vc (8282937), checkout cards + Order placed screen (243886c): "We've sent your order to <store>" and "Total" (nothing untrue), tested with sample data only.
- Every phone checkout is ours (html.hgn-co), map card only with an address (html.hgn-co-top). Round back + title, "Your order · N items" + Edit, one payment row, one card Tip / Delivery instructions / Add a coupon, no You May Also Like on checkout (14e996c).

## Not built yet
- Tip amounts (hers, Hyperzod setting), picture preload. Hyperzod's 2.5 s success animation still runs before Order placed.
