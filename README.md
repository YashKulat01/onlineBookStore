# BookNext Online Book Store

BookNext is a full-stack online book store for discovering books, managing a personal cart, placing orders, and paying with Razorpay. It includes a responsive customer storefront and a protected administrator interface for maintaining the catalogue and processing orders.

The repository contains two applications:

- `FrontEnd/`: React 19 single-page application built with Vite
- `BS-BackEnd/`: Spring Boot REST API using Spring Data JPA, Spring Security, JWT, and MySQL

## Features

### Customer features

- Browse all available books and view book details on cards
- Filter or browse the catalogue by category
- Register an account and sign in
- Keep the signed-in user and JWT in browser local storage
- Add books to a personal cart
- Increase, decrease, or remove cart quantities
- Enter a complete shipping address at checkout
- Review cart totals and a fixed delivery charge before payment
- Place an order and complete a Razorpay test payment
- Verify payment signatures, retry interrupted verification, or cancel a pending payment
- View order history and current order status
- Read About and Contact information
- Receive success and error notifications through toast messages

### Administrator features

- Sign in through the administrator role
- Access a dedicated `/admin` interface
- Add books with title, author, publisher, ISBN, category, price, description, and cover image
- View and search the complete catalogue
- Delete books by title
- View all customer orders
- Move orders through confirmed, preparing, and delivered states
- Cancel orders

### Backend features

- BCrypt password hashing
- JWT authentication and role-based authorization
- Separate `ROLE_USER` and `ROLE_ADMIN` permissions
- REST endpoints for users, authentication, books, carts, addresses, orders, payments, and Razorpay
- Soft-deletion support for books
- JPA entity relationships and MySQL persistence
- Multipart cover-image uploads
- Static serving of uploaded files
- Order ownership checks before Razorpay operations
- Server-side amount, cart, and payment verification checks
- Automatic creation of application roles and a default administrator

## Technology stack

### Frontend

| Technology | Purpose |
| --- | --- |
| React 19 | User interface and component state |
| React Router DOM 7 | Browser routes and layout navigation |
| Vite 8 | Development server and production bundling |
| Axios | HTTP requests and JWT authorization header injection |
| Vanilla CSS | Page layout and responsive design |
| Razorpay Checkout | Browser payment UI |
| ESLint | Frontend source linting |

### Backend

| Technology | Purpose |
| --- | --- |
| Java 25 | Backend language |
| Spring Boot 4.0.0 | REST application framework |
| Spring Web MVC | Controllers and JSON/multipart HTTP APIs |
| Spring Data JPA | Database entities and repositories |
| Hibernate | ORM and schema updates |
| MySQL | Relational database |
| Spring Security | Authentication and endpoint authorization |
| JJWT 0.13.0 | JWT creation and validation |
| BCrypt | Password encoding |
| ModelMapper | Entity/DTO mapping |
| Lombok | Boilerplate reduction |
| Razorpay Java SDK 1.4.8 | Test payment order creation and verification |
| Maven | Dependency management and builds |

## Application routes

### Public customer routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/categories` | Category catalogue |
| `/login` | Sign in |
| `/register` | Create an account |
| `/cart` | Shopping cart |
| `/checkout` | Shipping address and Razorpay checkout |
| `/orders` | Signed-in user's orders |
| `/about` | About BookNext |
| `/contact` | Contact information |

### Administrator routes

| Route | Page |
| --- | --- |
| `/admin` | Redirects to `/admin/books` |
| `/admin/books` | Catalogue management |
| `/admin/books/new` | Add a book |
| `/admin/orders` | Order management |

The frontend also checks the locally stored user role. The backend remains the final authority and rejects unauthorized API calls through Spring Security.

## Project structure

```text
onlineBookStore/
├── README.md
├── FrontEnd/
│   ├── public/
│   ├── src/
│   │   ├── 0_Main/                 # Router provider entry
│   │   ├── Components/             # Navbar, footer, cards, sidebar, banners
│   │   ├── Pages/                  # Customer pages
│   │   ├── Routes/                 # React Router route configuration
│   │   ├── admin/                  # Administrator layout and pages
│   │   ├── assets/                 # Images and catalogue fallback data
│   │   ├── api.js                  # Axios instance and response helpers
│   │   ├── AuthContext.jsx         # Authentication state and local storage
│   │   ├── ToastContext.jsx        # Toast notification state
│   │   └── theme.css
│   ├── package.json
│   └── vite.config.js
└── BS-BackEnd/
    ├── pom.xml
    └── src/
        ├── main/java/com/book_next/
        │   ├── config/             # Data seeding and upload configuration
        │   ├── controllers/        # REST controllers
        │   ├── dtos/               # API request/response models
        │   ├── entities/           # JPA database models
        │   ├── enums/              # Roles, categories, order and payment states
        │   ├── exceptions/         # Application exceptions
        │   ├── repositories/       # Spring Data repositories
        │   ├── security/           # JWT, login models, and security rules
        │   ├── services/           # Service interfaces
        │   └── servicesImpls/      # Service implementations
        ├── main/resources/
        │   └── application.properties
        └── test/java/com/book_next/
```

## Primitives and data model

The backend models the store with these main entities:

- `User`: name, email, encoded password, phone number, role, cart, and addresses
- `Role`: `ROLE_USER` or `ROLE_ADMIN`
- `Book`: title, author, publisher, ISBN, description, image path, price, category, and deletion state
- `Category`: book category values
- `Cart`: the cart owned by a user
- `CartItems`: one book and quantity within a cart
- `Address`: a user's shipping address associated with an order
- `Order`: owner, items, address, total, date, and order status
- `OrderItems`: quantity and purchase details for a book in an order
- `Payment`: gateway and internal payment state

Order lifecycle states are:

```text
PENDING_PAYMENT -> PLACED -> CONFIRMED -> PREPARING -> DELIVERED
                                           \-> CANCELLED
```

Payment lifecycle states are `PENDING`, `SUCCESS`, `FAILED`, and `SREFUNDED`.

## Prerequisites

Install the following before starting the project:

- JDK 25
- Maven 3.9 or newer, or use the included Maven wrapper
- Node.js 20.19 or newer
- npm
- MySQL 8 or compatible MySQL/MariaDB setup
- A Razorpay test account and test API credentials, if testing payments

## Database setup

Create the database expected by the backend:

```sql
CREATE DATABASE bookNext;
```

The default backend connection is configured in `BS-BackEnd/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://127.0.0.1:3306/<Db_name>
spring.datasource.username=<username>
spring.datasource.password=<password>
spring.jpa.hibernate.ddl-auto=update
server.port=<your port>
```

Update the URL, username, and password to match your local MySQL installation.

At startup, `DataLoader`:

1. Creates `ROLE_USER` and `ROLE_ADMIN` when missing
2. Creates the default administrator if it does not already exist

Default development administrator:

```text
Email: admin@booknext.com
Password: Admin@123
```

Change or remove these development credentials before real deployment.

## Backend configuration

The backend currently reads configuration from `application.properties`. Important settings include:

```properties
server.port=8082

book.images=images/books/
request.images=images/requests/

Razorpay.key=<your_razorpay_test_key>
Razorpay.secret=<your_razorpay_test_secret>

spring.app.jwtSecret=<base64_encoded_jwt_secret>
spring.app.jwtExpirationMs=172800000
```

Replace the existing JWT, Razorpay, and database values before deploying. Do not commit live credentials. The JWT value must be Base64-compatible secret material acceptable to JJWT.

### Razorpay test setup

1. Create a Razorpay test account.
2. Obtain test key and test secret values.
3. Set `Razorpay.key` and `Razorpay.secret` in `application.properties`, or supply equivalent external configuration.
4. Start MySQL and the backend.
5. Start the frontend and complete an order.

The frontend loads Razorpay Checkout from:

```text
https://checkout.razorpay.com/v1/checkout.js
```

Only a test key should be used in the frontend-facing payment response. The Razorpay secret remains on the backend.

## Run the backend

Open a terminal in `BS-BackEnd`.

On Windows, use the included wrapper:

```powershell
.\mvnw.cmd spring-boot:run
```

Using a system Maven installation:

```powershell
mvn spring-boot:run
```

The backend starts at:

```text
http://localhost:8082
```

`/uploads/**` and `/images/**` are publicly available, while data APIs follow role-based Spring Security rules.

## Run the frontend

Open a separate terminal in `FrontEnd`.

```powershell
npm install
npm run dev
```

Vite serves the customer and administrator interfaces at:

```text
http://localhost:5173
```

The Axios client defaults to `http://localhost:8082`. To use another backend, create `FrontEnd/.env.local`:

```dotenv
VITE_API_BASE_URL=http://localhost:8082
```

Restart Vite after changing the environment file.

## Frontend scripts

Run these commands from `FrontEnd/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Backend build and tests

Run these commands from `BS-BackEnd/`:

```powershell
.\mvnw.cmd test
.\mvnw.cmd package
```

The current test suite contains a Spring context-loading test. For deployment, run tests after changing database, security, payment, or entity configuration.

The packaged application can be run with:

```powershell
java -jar target\BS-BackEnd-0.0.1-SNAPSHOT.jar
```

## API overview

The backend exposes REST APIs through the following controller prefixes.

| Prefix | Main operations |
| --- | --- |
| `/auth` | User login and JWT generation |
| `/users` | Registration, user lookup, role lookup, and deletion |
| `/book` | Add, list, filter, and delete books |
| `/cart` | Add items, retrieve carts, update quantities, remove items, and clear carts |
| `/address` | Add and retrieve addresses and search addresses by city/state |
| `/orders` | Place orders, retrieve orders, update order status, and cancel/delete orders |
| `/payments` | Add and retrieve internal payment records |
| `/razorpay` | Create payment sessions, verify signatures, and mark payment failures |

### Authentication examples

Register:

```http
POST /users/register
Content-Type: application/json

{
  "name": "Example User",
  "email": "user@example.com",
  "password": "StrongPassword123",
  "phoneNo": "9876543210"
}
```

Login:

```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "StrongPassword123"
}
```

The login response includes a JWT and a user DTO. Send the token to protected endpoints:

```http
Authorization: Bearer <jwt>
```

The frontend stores this value in `localStorage` under `token` and the user DTO under `user`.

### Example book API calls

List all books:

```http
GET /book/get_books
```

Filter by category:

```http
GET /book/get_book/{category}
```

Add a book:

```http
POST /book/add_book
Content-Type: multipart/form-data
```

The multipart payload contains a `bookDTO` JSON part and an `image` file part. Adding or deleting books requires `ROLE_ADMIN`.

### Authorization summary

- Public: static uploads/images, user registration, login, and book reads
- User: personal cart operations, address creation, order placement, and payments
- Administrator: book modifications, user administration, all-cart and all-order access, address/user deletion, and order status updates

Authorization rules are implemented in `SecurityConfig.java`. The frontend route guard improves navigation but does not replace backend authorization.

## Image uploads

Book cover files are uploaded from the administrator interface and stored through `FileServiceImpl`. The configured image directory and upload handler serve images to the frontend.

The frontend image helper accepts:

- Full HTTP/HTTPS URLs
- Data URLs
- Relative backend paths
- Filenames, which it resolves under the upload image path

Ensure the backend process can write to its upload directory and that the browser and backend can reach the same origin or CORS-accessible address.

## CORS

The backend permits browser origins for:

- `http://localhost:5173`
- `http://localhost:4200`

Add deployment domains to `CorsConfigurationSource` in `SecurityConfig.java` before using the API from another frontend origin.

## Development notes

- JPA uses `ddl-auto=update`; it is convenient for development but not a migration system. Use Flyway or Liquibase for controlled production schema changes.
- The repository contains the Maven wrapper, compiled `target/` and `bin/` output, frontend dependencies, IDE settings, report documents, and presentation assets. Remove build artifacts and committed dependencies from version control if this repository is published or reused.
- Database-backed state should not be inferred from `FrontEnd/src/assets/Books.json`; this file is a catalogue fallback/data reference and is separate from the MySQL entities.
- Razorpay test credentials, JWT secrets, and database passwords in `application.properties` are development defaults and must be replaced before production use.
- Cart, order, and payment operations depend on the signed-in backend principal rather than trusting browser-only user values.
- The checkout flow validates cart item data, order totals, address fields, payment amounts, and Razorpay signatures.

## Troubleshooting

### Backend cannot connect to MySQL

- Confirm MySQL is running.
- Confirm the `bookNext` database exists.
- Verify username and password in `application.properties`.
- Confirm port `3306` is accessible.

### Frontend cannot reach the backend

- Confirm the backend is running on port `8082`.
- Confirm `VITE_API_BASE_URL` matches the backend URL.
- Restart Vite after updating `.env.local`.
- Confirm CORS includes the frontend origin.

### Administrator login fails

- Start the backend against the configured database.
- Confirm `DataLoader` created the default admin.
- Sign in with `admin@booknext.com` and `Admin@123`.
- Confirm the user's role is `ROLE_ADMIN`.

### JWT requests are rejected

- Confirm the browser has a `token` value from login.
- Confirm the frontend sends `Authorization: Bearer <token>`.
- Check whether the token has expired; the default lifetime is 172800000 milliseconds (48 hours).

### Razorpay does not open

- Verify both Razorpay test keys are configured.
- Check network access to `https://checkout.razorpay.com/v1/checkout.js`.
- Confirm the backend order and payment amount are valid.
- Complete payments using Razorpay test credentials and test payment methods.
