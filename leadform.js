/* Optimum lead form — tells the CRM who this is and where they came from.
 *
 * One GoHighLevel form is reused across optimumprotects.com. Each page's
 * iframe carries data-lead-type; this script builds the iframe URL with query
 * parameters that GHL maps onto hidden fields by their "query key".
 *
 * Mechanism is GHL's own: every field in a form definition carries a
 * hiddenFieldQueryKey equal to its tag. Verified 2026-12-03 against the live
 * form tLItETHvsJzdavy4OVDw — first_name, last_name and the custom field
 * contact.extra_notes all prefilled from the URL.
 *
 * THREE hidden fields must exist in the Bundle Village sub-account
 * (ot3Ddxxo8jYvWGs8yISc) with these exact query keys:
 *
 *   lead_source  — always "OP Site". Which property the lead came from, so a
 *                  website lead can never be mistaken for a social lead.
 *   lead_type    — the product line (below).
 *   source_page  — the exact path, e.g. /truckers/. Attribution detail.
 *
 * data-lead-type values are written to EXACTLY match Bundle Village's existing
 * tag names (read from the sub-account's tag list, 2026-12-03). They are
 * lowercase on purpose: the routing workflow applies the value as a tag
 * verbatim, so there is no translation table to drift out of step.
 *
 *   page                      data-lead-type              tag status in BV
 *   ------------------------  --------------------------  ----------------
 *   /health                   private health lead         EXISTS
 *   /final-expense/           fex lead                    EXISTS
 *   /mortgage-protection/     mortgage protection lead    EXISTS
 *   /iul/                     iul lead                    EXISTS
 *   /retirement               annuity lead                EXISTS
 *   /1millionbaby/            million baby lead           CREATE
 *   /term-life/               term lead                   CREATE
 *   /veterans/                vet lead                    CREATE
 *   /truckers/                trucker lead                CREATE
 *   / (homepage, general)     general lead                CREATE
 *   /jesse/ (business card)   general lead                EXISTS
 *
 * The card deliberately uses 'general lead', not a referral tag. That page
 * is indexed and anyone can find it, so it cannot know a visitor was
 * referred by a client rather than arriving from search. lead_type is the
 * product line, and the card covers health, life and retirement alike, so
 * 'general' is the honest answer. Where they came FROM is recorded
 * separately and factually, in lead_source = 'OP Card'.
 *
 * Because /health carries the tag Bundle Village's health automations already
 * listen for, the website feeds those workflows with no new workflow built.
 *
 * Paid traffic: utm_* / gclid / fbclid / ttclid pass straight through from the
 * visitor's own URL, so an ad click keeps its attribution.
 */
(function () {
  'use strict';

  // Which Optimum property the lead came from. Defaults to the website;
  // a page can override it with data-lead-source. Verified 2026-12-22
  // against the sub-account: contact.lead_source exists as a TEXT field
  // (id ivs6p5MtUNobJpmdGeKo), alongside lead_type and source_page.
  //
  //   property                  data-lead-source
  //   ------------------------  ----------------
  //   optimumprotects.com       OP Site          (default, every page)
  //   /jesse/ business card     OP Card
  var LEAD_SOURCE = 'OP Site';

  var PASSTHROUGH = [
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
    'gclid', 'fbclid', 'ttclid', 'msclkid'
  ];

  function build(frame) {
    var base = frame.getAttribute('data-src');
    if (!base) return;

    var url;
    try { url = new URL(base, window.location.href); }
    catch (e) { frame.src = base; return; }

    var q = url.searchParams;

    q.set('lead_source', frame.getAttribute('data-lead-source') || LEAD_SOURCE);

    // Which page this is. Set per page in the markup; falls back to General
    // so a form dropped on a new page is never silently untagged.
    q.set('lead_type', frame.getAttribute('data-lead-type') || 'general lead');

    // Where they actually were. Path only — no query string, so nothing a
    // visitor typed into their own URL rides along into the CRM.
    q.set('source_page', window.location.pathname || '/');

    // Ad attribution, straight from the visitor's URL.
    var incoming = new URLSearchParams(window.location.search);
    PASSTHROUGH.forEach(function (k) {
      var v = incoming.get(k);
      if (v) q.set(k, v);
    });

    url.search = q.toString();
    frame.src = url.toString();
  }

  function init() {
    var frames = document.querySelectorAll('iframe[data-src][data-form-id]');
    for (var i = 0; i < frames.length; i++) build(frames[i]);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
