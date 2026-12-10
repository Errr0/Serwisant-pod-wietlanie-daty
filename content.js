
(() => {
  "use strict";

  const YEARS_OF_WARRANTY = 2;

  const STYLE_ID = "serwisant-warranty-highlight-style";
  const HIGHLIGHT_CLASS = "serwisant-warranty-expired";

  // Dodajemy wygląd czerwonego podświetlenia.
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      .${HIGHLIGHT_CLASS} {
        background-color: #dc2626 !important;
        color: #ffffff !important;
        font-weight: bold !important;
        border: 2px solid #991b1b !important;
      }

      .${HIGHLIGHT_CLASS} * {
        color: #ffffff !important;
      }
    `;

    document.head.appendChild(style);
  }

  // Pobieranie komórki z wartością na podstawie etykiety.
  function getValueCell(label) {
    const cells = document.querySelectorAll(
      "td.column-definition"
    );

    for (const cell of cells) {
      if (
        cell.textContent.trim().replace(/\s+/g, " ") === label
      ) {
        return cell.nextElementSibling;
      }
    }

    return null;
  }

  // Obsługa daty ISO YYYY-MM-DD.

function parseISODate(value) {
  const text = value.trim();

  // Format: 2025-09-13
  let match = text.match(
    /^(\d{4})-(\d{2})-(\d{2})$/
  );

  if (match) {
    const [, y, m, d] = match;
    return createValidDate(Number(y), Number(m), Number(d));
  }

  // Format: 07-09-2024 lub 07.09.2024
  match = text.match(
    /^(\d{2})[-.](\d{2})[-.](\d{4})$/
  );

  if (match) {
    const [, d, m, y] = match;
    return createValidDate(Number(y), Number(m), Number(d));
  }

  return null;
}

function createValidDate(year, month, day) {
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}


  // Dodanie dwóch lat z obsługą 29 lutego.
  function addWarrantyYears(date, years) {
    const result = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );

    const originalMonth = result.getMonth();

    result.setFullYear(result.getFullYear() + years);

    // Jeśli docelowy rok nie ma 29 lutego,
    // przyjmujemy ostatni dzień lutego.
    if (result.getMonth() !== originalMonth) {
      result.setDate(0);
    }

    return result;
  }

  function today() {
    const now = new Date();

    return new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
  }

  function updateWarrantyHighlight() {
    const correctSaleCell = getValueCell(
      "Poprawna data sprzedaży"
    );

    const purchaseCell = getValueCell(
      "Data zakupu"
    );

    if (!correctSaleCell) return;

    // Usuwamy poprzednie oznaczenia.
    correctSaleCell.classList.remove(HIGHLIGHT_CLASS);

    if (purchaseCell) {
      purchaseCell.classList.remove(HIGHLIGHT_CLASS);
    }

    // UWAGA:
    // Do obliczeń używamy wyłącznie poprawnej daty sprzedaży.
    const saleDate = parseISODate(
      correctSaleCell.textContent
    );

    if (!saleDate) return;
    const warrantyEnd = addWarrantyYears(
      saleDate,
      YEARS_OF_WARRANTY
    );
    
    // Gwarancja wygasa po upływie rocznicy.
    if (today() > warrantyEnd) {
      correctSaleCell.classList.add(HIGHLIGHT_CLASS);

      if (purchaseCell) {
        purchaseCell.classList.add(HIGHLIGHT_CLASS);
      }

      correctSaleCell.title =
        "UWAGA! Minęły 2 lata od poprawnej daty sprzedaży.";

      if (purchaseCell) {
        purchaseCell.title =
          "Gwarancja minęła według poprawnej daty sprzedaży.";
      }
    } else {
      correctSaleCell.removeAttribute("title");

      if (purchaseCell) {
        purchaseCell.removeAttribute("title");
      }
    }
  }

  // Pierwsze uruchomienie.
  updateWarrantyHighlight();

  // Obsługa dynamicznie przeładowywanych paneli.
  const observer = new MutationObserver(() => {
    updateWarrantyHighlight();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });

})();


setTimeout(
function () {
    const search = document.querySelector('.application-search-query.tt-input');

    if (search) {
        search.value = '/';
        // search.dispatchEvent(new Event('input', { bubbles: true }));
    }
}, 1000
);


document.addEventListener('DOMContentLoaded', function () {
    const search = document.querySelector('.application-search-query.tt-input');

    if (search) {
        search.value = '/';
        // search.dispatchEvent(new Event('input', { bubbles: true }));
    }
});