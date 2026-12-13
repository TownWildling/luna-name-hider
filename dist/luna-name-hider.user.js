// ==UserScript==
// @name         Luna Name Hider
// @namespace    luna-name-hider
// @version      1.0.2
// @description  Hide profile names and gamertags in Amazon Luna and its in-game overlay.
// @license      MIT
// @updateURL    https://raw.githubusercontent.com/TownWildling/luna-name-hider/main/src/luna.meta.js
// @downloadURL  https://raw.githubusercontent.com/TownWildling/luna-name-hider/main/dist/luna-name-hider.user.js
// @match        https://luna.amazon.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(() => {

  // src/luna.ts
  var sheet = new CSSStyleSheet;
  sheet.replaceSync(`
  #item_nav_dropdown_player_impression div:has(+ [data-test-id="profile_name"]),
  #item_nav_dropdown_player_impression [data-test-id="profile_name"],
  #collection_player_selection [id^="player_selection_tile_"][role="button"] > div:nth-child(2),
  #item_edit_profile_panel div[title],
  #item_edit_profile_panel div[title] + div + div,
  :is(#profile_pin_entry_modal, #profile_pin_reset_create_modal) [id] > div:first-child:not(:has(*)):has(+ div:last-child > div:last-child),
  #profile_pin_reset_confirmation_modal div:has(+ div #reset_pin_continue) > div:nth-last-child(2),
  [data-test-id="profile_menu_display_name"],
  [data-test-id="purchase_modal_account_linked_display_name"],
  [data-test-id="global_overlay_player_details"] > div,
  [data-test-id="player_row_info"] > div > div:first-child,
  [data-test-id="remoteplaypartyplayer"] > div:first-child > div:nth-child(2),
  [data-test-id="player_name_and_discriminator"],
  [data-test-id="player_details_form"] > div > div > div > span:first-child {
    visibility: hidden !important;
  }

  #player_view_avatar,
  #item_edit_profile_panel_avatar,
  #player_nav_avatar img,
  #profile_set_pin_prompt_modal img[id$="_avatar"],
  #reset_pin_avatar,
  #collection_player_selection img[id$="_avatar"],
  div:has(+ [data-test-id="profile_menu_display_name"]) > img {
    pointer-events: none !important;
    font-size: 0 !important;
    color: transparent !important;
  }

  #player_details_profile_name,
  #player_edit_text_field,
  #player_edit_text_field::placeholder,
  :is(#player_details_profile_name, #player_edit_text_field)::selection {
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
    text-shadow: none !important;
    caret-color: white !important;
    forced-color-adjust: none !important;
  }
`);
  document.adoptedStyleSheets.push(sheet);
})();
