// 1. SELECT
const title = document.querySelector("#title");     // first CSS match
const btn = document.querySelector("#btn");
const list = document.querySelector("#list");
const allItems = document.querySelectorAll("li");  // all matches

// 2. MODIFY
title.textContent = "DOM Ready";                   // safe plain text
title.innerHTML = "DOM <span>Ready</span>";        // HTML inside
title.style.color = "teal";                        // inline CSS
title.classList.add("active");                     // add / remove / toggle class
title.setAttribute("data-ready", "true");          // set attribute
title.getAttribute("data-ready");                  // read attribute

// 3. CREATE & APPEND
const li = document.createElement("li");           // create element
li.textContent = "First item";
list.appendChild(li);                              // add at end
list.prepend(li);                                  // add at start

// 4. EVENTS
btn.addEventListener("click", () => {
  title.classList.toggle("highlight");
});

// 5. REMOVE
// li.remove();                                    // remove this element
// list.replaceChildren();                         // clear all children