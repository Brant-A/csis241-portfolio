// Lab 12 - Portfolio filters (All / Labs / Projects / Favorites)

// ---------- ELEMENTS ----------
const cards = document.querySelectorAll(".card");   // Every project/lab card on the page

// ---------- BUTTONS ----------
// Gives every filter button a click handler
document.querySelectorAll("[data-button-filter]").forEach(button => {
  button.addEventListener("click", () => {
    const f = button.dataset.buttonFilter;                 // Which button was clicked: all, labs, projects, or favorites

    // Check each card and show or not
    cards.forEach(card => {
      const match = f === "all"                                          // All: show every card
        || (f === "favorites" && card.dataset.favorite === "true")       // Favorites: only cards marked data-favorite="true"
        || card.dataset.type === f;                                      // Labs/Projects: card's data-type matches the button
      card.hidden = !match;                          // No match? Hide it. Match? Show it.
    });
  });
});
