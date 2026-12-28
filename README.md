# Orgello

> React/Redux on the client and Node/Express/PostgreSQL API on the server.

## Features

- Create boards, lists, and cards
- Drag and Drop functionality
- Board background images using Unsplash API
- Implemented Authentication and Authorization using JWT
- Data saved to a PostgreSQL database via Express API.
- Deployed to Heroku(server) and Netlify(client)

## Demo

![](demo.gif)

**Prerequisites**

- [Node](https://nodejs.org)
- [PostgreSQL](https://www.postgresql.org/)
- [Unsplash](https://unsplash.com/developers) account
- [Git](https://git-scm.com/)

## Install Locally

1. clone this repos 
   - client: `git clone git@github.com:ben-garcia/orgello.git`
   - server: `git clone git@github.com:ben-garcia/orgello-server.git`
2. `cd` into `/client` and `/server` and install dependencies with
   `npm install`
3. rename `.env.sample` to `.env` in `/server` and add the appropriate variables
   
```
DB_NAME=your_db__name
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
DB_DIALECT=your_db_dialect

JWT_SECRET=your_jwt_secret

UNSPLASH_ACCESS_KEY=your_unsplash_access_key
UNSPLASH_SECRET_KEY=your_unsplash_secret_key
```

4. Run database migrations
   
   `npm run db:migrate`
5. start the server(port 9000)
   
   `npm run start`
6. start the client(port 8080)

   `npm run start`

