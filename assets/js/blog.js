/* A Rey of Sunshine: category filter + pagination for listings, photo captions and copy-link for articles.
   Without JavaScript every card simply shows, so nothing is ever hidden from readers or search engines. */
(function () {
  "use strict";

  /* ---------- Listings: filter + paginate ---------- */
  document.querySelectorAll(".listing").forEach(function (listing) {
    var perPage = parseInt(listing.getAttribute("data-per-page"), 10) || 9;
    var useFeature = listing.hasAttribute("data-feature");
    var cards = Array.prototype.slice.call(listing.querySelectorAll(".cards > .card"));
    var chips = Array.prototype.slice.call(listing.querySelectorAll(".chip"));
    var pager = listing.querySelector(".pager");
    var status = listing.querySelector(".filter-status");
    var valid = chips.map(function (c) { return c.getAttribute("data-filter"); });

    var params = new URLSearchParams(location.search);
    var state = {
      filter: valid.indexOf(params.get("category")) > -1 ? params.get("category") : "all",
      page: Math.max(1, parseInt(params.get("page"), 10) || 1)
    };

    function syncUrl() {
      var p = new URLSearchParams(location.search);
      if (state.filter === "all") p.delete("category"); else p.set("category", state.filter);
      if (state.page === 1) p.delete("page"); else p.set("page", state.page);
      var qs = p.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
    }

    function button(label, page, opts) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      if (opts && opts.aria) b.setAttribute("aria-label", opts.aria);
      if (opts && opts.current) b.setAttribute("aria-current", "page");
      if (opts && opts.disabled) b.disabled = true;
      b.addEventListener("click", function () {
        state.page = page;
        render();
        listing.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return b;
    }

    function render() {
      var matching = cards.filter(function (c) {
        return state.filter === "all" || c.getAttribute("data-category") === state.filter;
      });
      var feature = useFeature && state.filter === "all";
      // The featured card takes a full row, so page 1 shows it plus perPage others
      var pages = Math.max(1, Math.ceil(Math.max(0, matching.length - (feature ? 1 : 0)) / perPage));
      if (state.page > pages) state.page = pages;
      var start, end;
      if (feature) {
        start = state.page === 1 ? 0 : 1 + (state.page - 1) * perPage;
        end = 1 + state.page * perPage;
      } else {
        start = (state.page - 1) * perPage;
        end = state.page * perPage;
      }

      cards.forEach(function (c) { c.hidden = true; c.classList.remove("is-feature"); });
      matching.slice(start, end).forEach(function (c, i) {
        c.hidden = false;
        if (feature && state.page === 1 && i === 0) c.classList.add("is-feature");
      });

      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", String(c.getAttribute("data-filter") === state.filter));
      });

      pager.innerHTML = "";
      if (pages > 1) {
        pager.hidden = false;
        pager.appendChild(button("←", state.page - 1, { aria: "Previous page", disabled: state.page === 1 }));
        for (var i = 1; i <= pages; i++) {
          pager.appendChild(button(String(i), i, { aria: "Page " + i, current: i === state.page }));
        }
        pager.appendChild(button("→", state.page + 1, { aria: "Next page", disabled: state.page === pages }));
      } else {
        pager.hidden = true;
      }

      if (status) {
        status.textContent = matching.length + (matching.length === 1 ? " article" : " articles") +
          (pages > 1 ? ", page " + state.page + " of " + pages : "");
      }
      syncUrl();
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.filter = chip.getAttribute("data-filter");
        state.page = 1;
        render();
      });
    });

    render();
  });

  /* ---------- Articles: photo captions ----------
     In the editor, a caption is either the image's title, or an italic line right under the photo. */
  var prose = document.querySelector(".prose");
  if (prose) {
    Array.prototype.slice.call(prose.querySelectorAll("img")).forEach(function (img) {
      if (img.closest("figure")) return;
      var p = img.parentElement;
      var onlyImage = p && p.tagName === "P" && p.textContent.trim() === "" && p.querySelectorAll("img").length === 1;
      var block = onlyImage ? p : img;
      var captionText = img.getAttribute("title");
      var next = block.nextElementSibling;
      var italicLine = next && next.tagName === "P" && next.children.length === 1 &&
        next.firstElementChild.tagName === "EM" && next.textContent.trim() === next.firstElementChild.textContent.trim();
      if (!captionText && !italicLine) return;

      var fig = document.createElement("figure");
      block.parentNode.insertBefore(fig, block);
      fig.appendChild(img);
      if (block !== img) block.remove();
      var cap = document.createElement("figcaption");
      if (italicLine) {
        cap.innerHTML = next.firstElementChild.innerHTML;
        next.remove();
      } else {
        cap.textContent = captionText;
      }
      fig.appendChild(cap);
    });

    // Links to other sites open in a new tab
    Array.prototype.slice.call(prose.querySelectorAll("a[href^='http']")).forEach(function (a) {
      if (a.hostname !== location.hostname) { a.target = "_blank"; a.rel = "noopener"; }
    });
  }

  /* ---------- Copy link ---------- */
  document.querySelectorAll(".copy-link").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.getAttribute("data-url");
      var done = function () { var t = btn.textContent; btn.textContent = "Link copied ✓"; setTimeout(function () { btn.textContent = t; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt("Copy this link:", url); });
      else prompt("Copy this link:", url);
    });
  });
})();
