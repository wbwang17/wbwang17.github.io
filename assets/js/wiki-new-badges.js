(function () {
  "use strict";

  var badges = document.querySelectorAll(".wiki-new-badge[data-published-at]");
  if (!badges.length) return;

  var wikiLifetime = 72 * 60 * 60 * 1000;
  var timestampPattern = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
  var timer;

  function newsLifetime(timestamp) {
    // Do calendar arithmetic on the published date, independent of the visitor's timezone.
    var start = new Date(timestamp.slice(0, 10) + "T00:00:00Z");
    var end = new Date(start.getTime());
    end.setUTCMonth(end.getUTCMonth() + 1);
    // A month without the original day ends the window on its last day.
    if (end.getUTCDate() !== start.getUTCDate()) end.setUTCDate(0);
    return end - start;
  }

  function updateBadges() {
    window.clearTimeout(timer);
    if (document.hidden) return;

    var now = Date.now();
    var nextChange = Infinity;

    Array.prototype.forEach.call(badges, function (badge) {
      var timestamp = badge.getAttribute("data-published-at") || "";
      var publishedAt = timestampPattern.test(timestamp) ? Date.parse(timestamp) : NaN;
      var expiresAt = publishedAt + (badge.hasAttribute("data-news") ? newsLifetime(timestamp) : wikiLifetime);

      badge.hidden = !(publishedAt <= now && now < expiresAt);

      if (publishedAt > now) {
        nextChange = Math.min(nextChange, publishedAt - now);
      } else if (expiresAt > now) {
        nextChange = Math.min(nextChange, expiresAt - now);
      }
    });

    // Expire open-page badges on time, and periodically recheck the local clock.
    if (nextChange !== Infinity) {
      timer = window.setTimeout(updateBadges, Math.min(nextChange, 60000));
    }
  }

  updateBadges();
  document.addEventListener("visibilitychange", updateBadges);
  window.addEventListener("pageshow", updateBadges);
}());
