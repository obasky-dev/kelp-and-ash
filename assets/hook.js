/*
 * The two-second hook: "What are you cooking?" -> the jar, the price, the buy
 * button. ~1 kB, no dependencies.
 *
 * Without JavaScript the chips are ordinary links to the comparison table, so
 * the page still answers the question, one scroll down. With it, the answer
 * arrives where the visitor is looking and the button changes to match.
 */
(function () {
  var picker = document.querySelector("[data-hook]");
  if (!picker) return;

  var out = picker.querySelector("[data-picker-out]");
  var cta = document.querySelector("[data-cta]");
  var chips = Array.prototype.slice.call(picker.querySelectorAll("[data-name]"));

  function choose(chip) {
    chips.forEach(function (c) {
      c.setAttribute("aria-pressed", c === chip ? "true" : "false");
    });
    if (out) {
      out.textContent = "";
      var line = document.createElement("strong");
      line.textContent = chip.getAttribute("data-line");
      var note = document.createElement("span");
      note.className = "was";
      note.textContent = chip.getAttribute("data-note");
      out.appendChild(line);
      out.appendChild(note);
    }
    if (cta) {
      cta.textContent = "Buy the " + chip.getAttribute("data-name").toLowerCase() +
        " — £" + chip.getAttribute("data-price");
    }
  }

  chips.forEach(function (chip) {
    chip.setAttribute("aria-pressed", "false");
    chip.addEventListener("click", function (event) {
      /* The anchor still works with no JS; with it, stay where the answer is. */
      event.preventDefault();
      choose(chip);
    });
  });
})();
