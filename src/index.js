import { Hono } from 'hono'
import { sql } from 'bun'

const app = new Hono()

const layout = (body) => `
<!DOCTYPE html>
<html>
<head>
  <title>Daily Sales Register</title>
  <style>
    body { background-color: black; color: yellow; font-family: Arial, sans-serif; padding: 2rem; }
    table { border-collapse: collapse; margin-top: 1rem; }
    th, td { border: 1px solid yellow; padding: 0.5rem 1rem; text-align: left; }
    button { background-color: black; color: yellow; border: 1px solid yellow; padding: 0.25rem 0.75rem; cursor: pointer; }
  </style>
</head>
<body>
  <h1>Daily Sales Register</h1>
  ${body}
</body>
</html>`

// READ: one page with the form and every row
app.get('/', async (c) => {
  // (5) the sales query goes here
  // (7) the total query goes here
  return c.html(layout(`
    <form method="post" action="/add">
      <input type="date" name="sale_date" required />
      <input type="number" name="amount" step="0.01" min="0" placeholder="amount" required />
      <button>add</button>
    </form>
    <!-- (5) the sales table goes here -->
    <!-- (7) the Total sales line goes here -->
  `))
})
// (8) the add route goes here
// (9) the delete route goes here

export default app
