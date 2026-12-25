//1. Client-side (JavaScript array slice)  
// [Good when all items are already in memory]
const items = ["a", "b", "c", "d", "e", "f", "g"];
const page = 2;       // 1-based page number
const limit = 3;      // items per page

const start = (page - 1) * limit; // 3
const end = start + limit;        // 6
const pageItems = items.slice(start, end); // ["d", "e", "f"]

//2. Server-side Offset / Limit (Page 1, 2, 3...)  
// [Good for tables with page buttons]
// Express / Node style handler
app.get("/items", async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  const rows = await db.query(
    "SELECT * FROM items ORDER BY id ASC LIMIT $1 OFFSET $2",
    [limit, offset]
  );

  res.json({ page, limit, data: rows });
});

// 3. Cursor Pagination ("Load More" / feeds)  
// [Good when new rows keep arriving and offset pages would duplicate or skip items]**</u>
// Request: GET /items?afterId=42&limit=10
app.get("/items", async (req, res) => {
  const afterId = Number(req.query.afterId) || 0;
  const limit = Number(req.query.limit) || 10;

  const rows = await db.query(
    "SELECT * FROM items WHERE id > $1 ORDER BY id ASC LIMIT $2",
    [afterId, limit]
  );

  const nextCursor = rows.length ? rows[rows.length - 1].id : null;
  res.json({ data: rows, nextCursor });
});