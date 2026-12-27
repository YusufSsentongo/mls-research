(() => {
  const searchRegions = document.querySelectorAll('[data-entry-search]');

  searchRegions.forEach((region) => {
    const input = region.querySelector('[data-entry-filter]');
    const emptyMessage = region.querySelector('[data-entry-empty]');
    const resultsId = input?.getAttribute('aria-controls');
    const results = resultsId ? document.getElementById(resultsId) : null;
    const cards = results ? Array.from(results.querySelectorAll('[data-entry-card]')) : [];

    if (!input || !emptyMessage || cards.length === 0) return;

    const searchableCards = cards.map((card) => ({
      element: card,
      text: card.textContent.toLocaleLowerCase(),
    }));

    const filterCards = () => {
      const query = input.value.trim().toLocaleLowerCase();
      let visibleCount = 0;

      searchableCards.forEach(({ element, text }) => {
        const matches = !query || text.includes(query);
        element.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      emptyMessage.hidden = visibleCount !== 0;
    };

    input.addEventListener('input', filterCards);
    region.hidden = false;
    filterCards();
  });
})();
