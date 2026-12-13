# 01 — Server Setup (Express + /api/health)

## 1. Kya banaya

Humne HireCode ka backend ka "skeleton" banaya hai. `server/` folder mein ek Express server hai jo port 5000 par chalta hai, aur abhi uska ek hi route hai: `GET /api/health`. Ye batata hai ki server zinda hai.

Saath mein proper folder structure banaya (routes, controllers, models, config, middleware), taaki aage Auth, Problems jaise features add karte waqt code saaf rahe. Config `.env` file se aata hai, code mein hardcoded nahi hai. Ek central error handler aur 404 handler bhi hai, taaki har response ka format same rahe: `{ success, data, message }`.

MongoDB abhi nahi lagaya hai, wo next feature mein aayega.

---

## 2. Har file ka kaam

| File | Kaam |
|---|---|
| `server/package.json` | Project ki ID card: naam, dependencies, scripts. `npm run dev` nodemon se server chalata hai, `npm start` plain node se (production ke liye). |
| `server/package-lock.json` | Har package ka exact version lock karta hai, taaki sabki machine par same version install ho. Ise git mein commit karna hai. |
| `server/.env` | Asli config values (`PORT=5000`). Ye **git mein nahi jaati**, kyunki `.gitignore` mein `.env` hai. |
| `server/.env.example` | `.env` ka template, bina secret values ke. Naya developer ise copy karke apni `.env` bana leta hai. Ye git mein jaati hai. |
| `server/config/index.js` | `dotenv` se `.env` load karta hai aur ek saaf `config` object export karta hai (`port`, `nodeEnv`). Baaki code `process.env` ki jagah yahin se padhta hai. |
| `server/index.js` | Entry point. Express app banata hai, JSON parser lagata hai, routes jodta hai, 404 aur error handler lagata hai, phir `app.listen` se server start karta hai. |
| `server/routes/healthRoutes.js` | Batata hai ki kaunsa URL aur method kis controller par jayega. Yahan `GET /` hai, jo `/api/health` par mount hota hai. |
| `server/controllers/healthController.js` | Asli logic. Status, uptime aur timestamp JSON mein bhejta hai. |
| `server/middleware/notFound.js` | Koi route match nahi hua to 404 JSON bhejta hai. |
| `server/middleware/errorHandler.js` | Central error handler. Kahin bhi error aaye, yahan pakda jaata hai aur same format mein response jaata hai. Production mein 500 errors ki internal details chhupata hai. |
| `server/models/.gitkeep` | Khaali placeholder. Git khaali folders track nahi karta, isliye ye file daali hai. Mongoose models next feature mein aayenge. |

**Request ka flow:**
```
Client → index.js (express.json) → /api/health → healthRoutes → healthController → JSON response
                                 → koi match nahi → notFound (404)
                         kahin error aaya → errorHandler (500 / custom)
```

---

## 3. Naye concepts

### a) npm aur package.json
npm Node ka package manager hai. `npm init -y` ek `package.json` banata hai.
- **dependencies**: production mein chahiye (express, dotenv)
- **devDependencies**: sirf development mein chahiye (nodemon). Ye `npm install -D` se install hoti hain.

```json
"scripts": { "start": "node index.js", "dev": "nodemon index.js" }
```
`npm run dev` chalao to nodemon chalta hai. `start` special hai, isliye `npm start` bina "run" ke bhi chal jaata hai.

### b) Express
Node ka minimal web framework hai. Ye routing (`app.get`, `router.get`), middleware aur response helpers (`res.json`, `res.status`) deta hai.
```js
const app = express();
app.get('/hello', (req, res) => res.json({ msg: 'hi' }));
app.listen(5000);
```
Note: humne **Express 5** install kiya hai. Isme async route mein error throw ho to wo apne aap error handler tak pahunch jaata hai. Express 4 mein iske liye `try/catch` aur `next(err)` likhna padta tha.

### c) Middleware
Middleware ek function hai `(req, res, next)` jo request aur response ke beech mein chalta hai. Ye teen kaam kar sakta hai:
1. Request badalna (jaise `express.json()` body parse karke `req.body` bana deta hai)
2. Khud response bhej dena (jaise `notFound`)
3. `next()` call karke aage bhej dena

```js
app.use((req, res, next) => {
  console.log(req.method, req.url); // logger middleware
  next(); // next() bhoole to request latki reh jaayegi
});
```
**Order matter karta hai.** Express middleware ko upar se neeche chalata hai. Isliye `notFound` aur `errorHandler` sabse aakhir mein hain.

### d) Error-handling middleware
Agar function mein **4 arguments** hon `(err, req, res, next)`, to Express use error handler maanta hai. Koi route `throw new Error()` kare ya `next(err)` call kare, to control seedha yahan aata hai.
```js
router.get('/boom', () => { throw new Error('Something broke'); });
// → errorHandler → { success:false, data:null, message:'Something broke' } with 500
```

### e) Router + MVC-style structure
`express.Router()` ek mini-app hai. Har feature ke routes alag file mein rakhte hain, phir `index.js` mein mount karte hain:
```js
app.use('/api/health', healthRoutes); // router ke andar '/' = /api/health
```
Kaam ka batwara aise hai:
- **Routes**: URL kahan jayega
- **Controllers**: kya karna hai
- **Models**: data ka shape (DB)
- **Middleware**: beech ke checks (auth, errors)
- **Config**: settings

### f) Environment variables + dotenv
Config (port, DB URL, secrets) code mein nahi, environment mein rakhte hain. Fayda ye hai ki same code dev, test aur prod mein alag values ke saath chal jaata hai, aur secrets git mein nahi jaate. `dotenv` `.env` file padhke `process.env` mein daal deta hai.
```js
require('dotenv').config();
console.log(process.env.PORT); // "5000" (hamesha string hota hai, isliye Number() kiya)
```

### g) nodemon
Ye files watch karta hai aur change hote hi server restart kar deta hai. Sirf development ke liye hai. Production mein `node` ya PM2 ya Docker use hota hai.

### h) Health check endpoint
Ek simple route jo batata hai "main zinda hoon". Load balancer, Kubernetes (liveness/readiness probes) aur monitoring tools isi ko baar-baar hit karte hain. Aage DevOps phase mein ye kaam aayega.

---

## 4. Kaise test karein

1. Terminal kholo:
   ```powershell
   cd d:\hirecode\server
   npm install        # sirf pehli baar, ya naye clone ke baad
   npm run dev
   ```
   Output mein dikhna chahiye: `Server running on http://localhost:5000 (development)`
2. **Browser:** `http://localhost:5000/api/health` kholo. JSON aana chahiye jisme `"success": true` aur `"status": "ok"` ho.
3. **Thunder Client (VS Code):**
   - New Request → Method `GET` → URL `http://localhost:5000/api/health` → Send
   - Status **200 OK** aur JSON body dikhni chahiye
4. **404 test:** `GET http://localhost:5000/api/xyz` bhejo. Status **404** aana chahiye aur body: `{"success":false,"data":null,"message":"Route not found: GET /api/xyz"}`
5. **nodemon test:** server chalte hue `healthController.js` mein message badlo aur save karo. Terminal mein restart dikhega, aur dobara request bhejoge to naya message aayega.
6. **.env test:** `.env` mein `PORT=4000` karo, save karo, aur `http://localhost:4000/api/health` hit karo. Test ke baad wapas 5000 kar dena.
7. Band karne ke liye terminal mein `Ctrl + C`.

---

## 5. Interview Questions

### Q1. Why did you choose Express for the backend?
**Answer:** Express is a minimal, unopinionated Node.js framework. It gives routing, middleware and simple request/response helpers without forcing a structure, it has a huge ecosystem (helmet, cors, rate-limit), and it fits the MERN stack I already know.

- **Cross: What alternatives did you consider?**
  Fastify (faster, built-in schema validation), NestJS (opinionated, TypeScript, Angular-like structure), Koa (from the Express team, more modern async design). For a learning project with a clear structure I preferred Express's simplicity; NestJS would add a lot of abstraction.
- **Cross: Is Express fast enough for a code execution platform?**
  Yes, because the API server does not run the code. Heavy work is pushed to a Redis/BullMQ queue and processed by separate workers. The API only accepts requests and returns results, which is I/O-bound, and Node handles that well.
- **Cross: Which Express version, and does it matter?**
  Express 5. The main difference is that errors in async route handlers (rejected promises) are automatically forwarded to the error middleware. In Express 4 you needed try/catch + next(err) or a wrapper like express-async-handler.

### Q2. What is middleware in Express?
**Answer:** A middleware is a function with `(req, res, next)` that runs between receiving the request and sending the response. It can modify req/res, end the request by sending a response, or call `next()` to pass control to the next middleware. Examples: `express.json()`, auth checks, logging.

- **Cross: What happens if a middleware neither sends a response nor calls next()?**
  The request hangs; the client waits until it times out. That's a common bug.
- **Cross: Why does the order of `app.use` matter?**
  Express runs middleware in the order it was registered. Body parsing must come before routes that read `req.body`, and the 404 and error handlers must come after all routes, otherwise they'd catch requests that should have matched.
- **Cross: How is an error middleware different?**
  It takes 4 arguments `(err, req, res, next)`. Express only calls it when an error is thrown or `next(err)` is called.

### Q3. Why do you have a central error handler?
**Answer:** So that every error, from any route, is returned in one consistent format `{ success: false, data: null, message }` with the right status code, and is logged in one place. Controllers stay clean: they just throw, and the handler decides the response.

- **Cross: Why hide the error message in production for 500 errors?**
  Internal messages can leak stack details, file paths or DB info that help attackers. Users get a generic "Internal server error"; full details go to server logs.
- **Cross: How would you return a 400 or 401 from a controller?**
  Create an error with a `statusCode` property (e.g. a small custom `AppError` class) and throw it; the handler reads `err.statusCode`.
- **Cross: What about errors outside Express, like an unhandled promise rejection at startup?**
  Those don't go through Express middleware. You handle them with `process.on('unhandledRejection')` / `uncaughtException`, log them, and usually exit so a process manager or Kubernetes restarts the app.

### Q4. Why use environment variables and a .env file?
**Answer:** Config like ports, DB URLs and secret keys changes between environments and must not be in source code. With env variables the same code runs in dev/staging/prod with different values, and secrets never get committed to git. `dotenv` loads `.env` into `process.env` for local development.

- **Cross: Why commit .env.example but not .env?**
  `.env.example` documents which variables are needed without real values, so a new developer can set up quickly. `.env` has real secrets, so it's in `.gitignore`.
- **Cross: In production on AWS/Kubernetes, do you still use a .env file?**
  Usually not. Variables come from the platform: Kubernetes ConfigMaps/Secrets, AWS Secrets Manager / Parameter Store, or ECS task definitions. `dotenv` just finds no file and the existing env vars are used.
- **Cross: Why do you wrap env reading in a config file?**
  One place to read, convert types (PORT is a string, so `Number()`), and set defaults. Other files import `config` instead of scattering `process.env` everywhere, which is easier to test and change.

### Q5. Explain your folder structure. Why split routes and controllers?
**Answer:** It's separation of concerns. Routes only map URL + method to a function; controllers hold the request logic; models define data shape; middleware handles cross-cutting things like auth and errors; config holds settings. Each file has one job, so it's easier to read, test and grow feature by feature.

- **Cross: Isn't this overkill for one health route?**
  For one route, yes. But the project will have auth, problems, submissions, assessments and interviews. Setting the structure now avoids a big refactor later and keeps every feature consistent.
- **Cross: Where would business logic go as the app grows?**
  In a `services/` layer. Controllers handle HTTP (read req, send res), services hold the business logic, and models handle the DB. This makes logic reusable, for example by the worker, and testable without HTTP.
- **Cross: What is the health endpoint actually used for?**
  Load balancers and Kubernetes liveness/readiness probes call it to decide whether to send traffic or restart the container. Later it can also check DB and Redis connectivity.

---

## 6. Common mistakes / bugs

| Galti | Kya hota hai | Fix |
|---|---|---|
| `.env` git mein commit ho gayi | Secrets leak ho jaate hain | `.gitignore` mein `.env` rakho. Agar galti se push ho gayi, to secret turant **rotate** karo (sirf file delete karna kaafi nahi, git history mein reh jaati hai). |
| `dotenv.config()` baad mein call kiya | `process.env.PORT` undefined aata hai | Config sabse pehle load karo. Hum `config/index.js` mein load karte hain aur `index.js` usse import karta hai. |
| `.env` galat folder mein rakhi | Values load nahi hotin | `.env` `server/` mein honi chahiye, aur `npm run dev` bhi `server/` folder ke andar se chalana hai. |
| `EADDRINUSE: address already in use :::5000` | Server start nahi hota | Port pe pehle se koi process chal raha hai (purana server). Use band karo, ya PORT badlo. |
| `notFound` ko routes se **pehle** laga diya | Har request 404 deti hai | 404 aur error handler hamesha sabse last mein. |
| Error handler mein 3 args likhe | Express use normal middleware maanta hai aur errors pakde nahi jaate | Chaaron args chahiye: `(err, req, res, next)`, chahe `next` use na ho. |
| `next()` call karna bhool gaye | Request hang ho jaati hai | Ya to response bhejo, ya `next()` call karo. |
| nodemon ko dependency mein daala (`-D` ke bina) | Production image bina wajah bhaari ho jaati hai | Dev tools `npm install -D` se install karo. |
| `.env` value mein spaces ya quotes | Galat value aati hai | Format `PORT=5000` rakho: `=` ke aas-paas space nahi. |

---

## 7. Mera task (bina AI ke)

`GET /api/health/time` naam ka naya route banao. Ye return kare:
```json
{ "success": true, "data": { "serverTime": "<ISO time>", "timezone": "<server timezone>" }, "message": "Server time" }
```
Hints:
- Naya controller function `healthController.js` mein likho aur export karo.
- `healthRoutes.js` mein `router.get('/time', ...)` jodo.
- Timezone ke liye: `Intl.DateTimeFormat().resolvedOptions().timeZone`

**Bonus:** ek `/api/health/boom` route banao jo `throw new Error('Test error')` kare. Check karo ki response `errorHandler` ke format mein aata hai aur status 500 hai. Phir `.env` mein `NODE_ENV=production` karke dekho ki message kaise badalta hai. Test ke baad ye route hata dena.

---

## 8. Commit message

```
feat(server): set up Express server with health route

- Init server/ with express, dotenv, nodemon (dev)
- Add folder structure: routes, controllers, models, config, middleware
- Add GET /api/health returning { success, data, message }
- Add 404 and central error-handling middleware
- Add .env.example and dev/start scripts
```
