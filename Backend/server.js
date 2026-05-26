// const jsonServer = require("json-server");
// const path = require("path");
// const fs = require("fs");

// const server = jsonServer.create();
// const middlewares = jsonServer.defaults({ static: "./public" });

// const dbPath = path.join(__dirname, "db.json");

// const router =
//   jsonServer.router(dbPath);

// const PORT = process.env.PORT || 3001;

// server.use(middlewares);

// server.use((req, res, next) => {
//   res.header("Access-Control-Allow-Origin", "*");
//   res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
//   res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
//   if (req.method === "OPTIONS") {
//     return res.sendStatus(200);
//   }
//   next();
// });

// server.use(jsonServer.bodyParser);

// server.use((req, res, next) => {
//   if (req.method === "POST" && req.path === "/expenses") {
//     req.body.date = req.body.date || new Date().toISOString();
//   }
//   next();
// });

// server.get("/health", (req, res) => {
//   res.json({
//     status: "ok",
//     name: "SpendWise Training API",
//     endpoints: {
//       expenses: "/expenses",
//       categories: "/categories",
//       budget: "/budget",
//       profile: "/profile"
//     }
//   });
// });

// server.get("/reset", (req, res) => {
//   const fresh = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
//   router.db.setState(fresh);
//   res.json({ status: "reset", message: "Database reset to original state" });
// });

// server.use(router);

// server.listen(PORT, "0.0.0.0", () => {
//   console.log(`SpendWise API running on port ${PORT}`);
//   console.log(`  Endpoints:`);
//   console.log(`    GET    /expenses`);
//   console.log(`    GET    /expenses/:id`);
//   console.log(`    POST   /expenses`);
//   console.log(`    PUT    /expenses/:id`);
//   console.log(`    PATCH  /expenses/:id`);
//   console.log(`    DELETE /expenses/:id`);
//   console.log(`    GET    /categories`);
//   console.log(`    GET    /budget`);
//   console.log(`    GET    /profile`);
//   console.log(`    GET    /health`);
//   console.log(`    GET    /reset`);
// });
const jsonServer = require('json-server');

const path = require('path');

const server = jsonServer.create();

const middlewares =
  jsonServer.defaults({
    static: './public',
  });

const dbPath =
  path.join(
    __dirname,
    'db.json'
  );

const router =
  jsonServer.router(dbPath);

const PORT =
  process.env.PORT || 3001;

server.use(middlewares);

server.use(jsonServer.bodyParser);

server.use((req, res, next) => {

  res.header(
    'Access-Control-Allow-Origin',
    '*'
  );

  res.header(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, PATCH, DELETE, OPTIONS'
  );

  res.header(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization'
  );

  if (
    req.method === 'OPTIONS'
  ) {
    return res.sendStatus(200);
  }

  next();
});

server.use((req, res, next) => {

  if (
    req.method === 'POST'
    &&
    req.path === '/expenses'
  ) {

    req.body.date =
      req.body.date
      ||
      new Date().toISOString();
  }

  next();
});

server.get(
  '/health',
  (req, res) => {

    res.json({

      status: 'ok',

      endpoints: {

        expenses:
          '/expenses',

        users:
          '/users',

        categories:
          '/categories',

        budget:
          '/budget',

        profile:
          '/profile',
      },
    });
  }
);

server.use(router);

server.listen(
  PORT,
  '0.0.0.0',
  () => {

    console.log(
      `Server running on ${PORT}`
    );
  }
);
