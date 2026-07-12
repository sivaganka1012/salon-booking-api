# 💇 Salon Booking API

A RESTful Salon Booking System built with **NestJS**, **TypeScript**, **PostgreSQL**, **TypeORM**, **JWT Authentication**, and **Swagger**.

---

##  Features

- User Registration
- User Login (JWT Authentication)
- Create, Update, Delete Services
- View All Services
- Book Salon Services
- Update Booking
- Delete Booking
- Swagger API Documentation
- Input Validation using class-validator

---

##  Tech Stack

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- JWT
- Passport
- bcrypt
- Swagger
- class-validator

---

##  Project Structure

```
src
├── auth
├── users
├── services
├── bookings
├── app.module.ts
└── main.ts
```

---

##  Installation

Clone the repository

```bash
git clone https://github.com/sivaganka1012/salon-booking-api.git
```

Go to the project folder

```bash
cd salon-booking-api
```

Install dependencies

```bash
npm install
```

---

## Run the Application

Development

```bash
npm run start:dev
```

Production

```bash
npm run start:prod
```

---

##  Swagger API Documentation

Open your browser

```
http://localhost:3000/api
```

---

##  Authentication APIs

### Register

```
POST /auth/register
```

### Login

```
POST /auth/login
```

---

##  Service APIs

- POST /services
- GET /services
- GET /services/:id
- PUT /services/:id
- DELETE /services/:id

---

##  Booking APIs

- POST /bookings
- GET /bookings
- GET /bookings/:id
- PUT /bookings/:id
- DELETE /bookings/:id

---

##  Screenshots

Project screenshots are available inside the **screenshots/** folder.

---

## 👨‍💻 Author

**Sivaganka Sivaneswaran**

GitHub:
https://github.com/sivaganka1012

---

##  License

This project was developed for the **EN2H Backend Engineering Internship Technical Assessment**.
