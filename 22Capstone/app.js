// DOM & CONSTANTS
const listEl = document.getElementById("list");
const spacerEl = document.getElementById("spacer");
const rowsEl = document.getElementById("rows");
const statusEl = document.getElementById("status");
const moreBtn = document.getElementById("more");

const ROW_HEIGHT = 30;
const PAGE_SIZE = 20;

// Mock database (100 items total)
const db = Array.from({ length: 1000 }, (_, i) => ({ id: i + 1, text: `Row ${i + 1}` }));

// APPLICATION STATE
let items = [];
let cursor = 0; // ID of the last fetched row (cursor-based pagination anchor)
let loading = false;

// HOISTING
// `init()` is called here before its declaration below. Function declarations are
// hoisted, so this works; `const`/`let` above are NOT hoisted into usable values.
init();     //this function is called before its declaration, but it works because function declarations are hoisted

function init() {
  // NORMAL FUNCTION (`this` = the clicked button element)
  moreBtn.addEventListener("click", function () {
    console.log("Button clicked, this.id =", this.id);
    loadMore();
  });

  // ARROW FUNCTION (no own `this`; re-renders visible slice on scroll)
  listEl.addEventListener("scroll", () => {
    render();
    // Auto-load next cursor page when scrolled near the bottom
    if (listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 20) {
      loadMore();
    }
  });

  loadMore(); // Initial page load
}

// MOCK API + CURSOR PAGINATION + PROMISE
function fetchPage(afterId, limit) {
  return new Promise((resolve) => {
    // setTimeout hands the timer to the Web API so the main thread stays free
    setTimeout(() => {
      const start = db.findIndex((item) => item.id > afterId);
      const rows = start === -1 ? [] : db.slice(start, start + limit);
      const nextCursor = rows.length ? rows[rows.length - 1].id : null;
      resolve({ rows, nextCursor });
    }, 300);
  });
}

// ASYNC / AWAIT
// ka kaam yahan Promise-based API call ko readable, step-by-step tareeqay se handle karna hai—bina UI freeze kiye.
async function loadMore() {
  if (loading || cursor === null) return;
  loading = true;
  statusEl.textContent = "Loading...";

  // Pauses only `loadMore` until the Promise resolves; UI stays responsive
  const { rows, nextCursor } = await fetchPage(cursor, PAGE_SIZE);

  items.push(...rows);
  cursor = nextCursor;
  spacerEl.style.height = `${items.length * ROW_HEIGHT}px`;

  loading = false;
  statusEl.textContent = `Loaded ${items.length} items`;
  render();
}

// CLOSURE FACTORY FOR EVENTS
// Each row gets its own private `clicks` variable kept alive by the returned handler
// Closure har row ke click handler ko uski apni row aur private clicks count bina global state ke yaad rakhta hai.
function makeRowHandler(row) {
  let clicks = 0;
  return () => {
    clicks += 1;
    statusEl.textContent = `Clicked ${row.text} (${clicks}x)`;
  };
}

// VIRTUALIZATION (WINDOWING)
// poori lambi list ke bajay sirf woh rows DOM mein banana 
// jo abhi screen par nazar aa rahi hain (plus thora sa buffer).
function render() {
  const start = Math.floor(listEl.scrollTop / ROW_HEIGHT);
  const visibleCount = Math.ceil(listEl.clientHeight / ROW_HEIGHT) + 1;
  const end = Math.min(items.length, start + visibleCount);

  // Shift the rendered block down to match the current scroll position
  rowsEl.style.transform = `translateY(${start * ROW_HEIGHT}px)`;
  rowsEl.replaceChildren(); // Drop off-screen DOM nodes instead of keeping all 100

  for (let i = start; i < end; i++) {
    const row = items[i];
    const div = document.createElement("div");
    div.className = "row";
    div.textContent = row.text;
    div.addEventListener("click", makeRowHandler(row));
    rowsEl.appendChild(div);
  }
}