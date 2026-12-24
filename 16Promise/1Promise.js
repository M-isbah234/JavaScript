// 1. Aik Promise banaya jo 2 sec baad data deta hai
function fakeApiCall() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Comments mil gaye!");
    }, 2000);
  });
}

// 2. Async function ke andar await
async function loadPage() {
  console.log("1. Request bheji...");
  const result = await fakeApiCall(); // is function mn 2 sec rukega
  console.log("2. " + result); // Ye tab chalega jab Promise met/resolved ho jaye
}

loadPage();
console.log("3. Baqi page ka kaam jaari hai");