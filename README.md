# WorkforcePro Manpower Website

Full working manpower website using **HTML, CSS, JavaScript, Node.js, Express.js and MySQL**.

## Pages

- Home: `http://localhost:3000/`
- Employer lead form: `http://localhost:3000/employer.html`
- Worker registration: `http://localhost:3000/worker.html`
- Contact form: `http://localhost:3000/contact.html`
- Manager dashboard: `http://localhost:3000/admin.html`

## Setup

1. Install Node.js and MySQL.
2. Open this project folder in terminal.
3. Install packages:

```bash
npm install
```

4. Create `.env` file from `.env.example`:

```bash
cp .env.example .env
```

5. Edit `.env` and set your MySQL username/password.
6. Create database and tables:

```bash
npm run init-db
```

7. Start website:

```bash
npm start
```

8. Open:

```text
http://localhost:3000
```

## Manager Dashboard

Open `http://localhost:3000/admin.html` and enter the `ADMIN_KEY` from `.env`.
Default example key is:

```text
manager123
```

## Database Tables

- `employer_leads`
- `worker_applications`
- `contact_messages`

The SQL file is available at `sql/schema.sql`.
