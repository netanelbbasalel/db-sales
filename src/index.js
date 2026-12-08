import { Hono } from 'hono'
import { sql } from 'bun'

const app = new Hono()

const layout = (body) => `
<!DOCTYPE html>
<html>
<head>
  <title>Daily Sales Register</title>
  <!-- (3) the styles go here -->
</head>
<body>
  <h1>Daily Sales Register</h1>
  ${body}
</body>
</html>`

// main page route: you will edit this line often
app.get('/', (c) => c.html(layout('')))

// (4) the register page route replaces the app.get line above
// (8) the add route goes here
// (9) the delete route goes here

export default app
