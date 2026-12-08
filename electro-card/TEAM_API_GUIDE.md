# Electro-Card — Team API & Integration Guide

This guide defines the shared API contract, exact field names, user roles, and WebSocket configuration so **Frontend (Member 1)**, **Security/Admin (Member 2)**, and **Core E-Commerce (Member 3)** integrate smoothly without mismatches.

---

## 1. Environment & Base Configuration

- **Backend Base URL:** `http://localhost:8082`
- **Allowed Frontend CORS Origins:**
  - `http://localhost:5173` (Vite React)
  - `http://localhost:3000` (Create React App)
- **Database:** MongoDB Atlas (`electrocard_db`)
- **Default Seeded Admin Account:**
  - **Email:** `admin@electrocard.com`
  - **Password:** `Admin@123`

---

## 2. Exact Role Names (Case-Sensitive)

All frontend checks and backend endpoints **must** use these exact uppercase role strings:

- `"CUSTOMER"` — Standard customer role (assigned automatically on `/api/auth/register`)
- `"ADMIN"` — Administrator role

> **Frontend Note:** Check `user.role === "ADMIN"` (do **not** use `"admin"` or `"ROLE_ADMIN"` in React).

---

## 3. Authentication Endpoints (Public)

### Register Customer
- **URL:** `POST /api/auth/register`
- **Auth Required:** No
- **Request Body:**
  ```json
  {
    "fullName": "Kamal Perera",
    "email": "kamal@test.com",
    "password": "Password@123",
    "phone": "0771234567",
    "address": "Colombo"
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "token": "<JWT_TOKEN>",
    "id": "6b0d2eb585fc4c8fc7feba43",
    "fullName": "Kamal Perera",
    "email": "kamal@test.com",
    "role": "CUSTOMER"
  }
  ```

### Login
- **URL:** `POST /api/auth/login`
- **Auth Required:** No
- **Request Body:**
  ```json
  {
    "email": "kamal@test.com",
    "password": "Password@123"
  }
  ```
- **Response (`200 OK`):** Same as Register response (`token`, `id`, `fullName`, `email`, `role`).

---

## 4. User Profile Endpoints (Authenticated)

Include header on all protected requests:
```http
Authorization: Bearer <JWT_TOKEN>
```

### Get My Profile
- **URL:** `GET /api/users/me`
- **Auth Required:** `CUSTOMER` or `ADMIN`
- **Response (`200 OK`):**
  ```json
  {
    "id": "6b0d2eb585fc4c8fc7feba43",
    "fullName": "Kamal Perera",
    "email": "kamal@test.com",
    "phone": "0771234567",
    "address": "Colombo",
    "role": "CUSTOMER"
  }
  ```

### Update My Profile
- **URL:** `PUT /api/users/me`
- **Auth Required:** `CUSTOMER` or `ADMIN`
- **Request Body:**
  ```json
  {
    "fullName": "Kamal Perera",
    "phone": "0779999999",
    "address": "Kandy"
  }
  ```
- **Response (`200 OK`):** Updated `UserProfileResponse`.

---

## 5. Admin RBAC Endpoints (`ADMIN` Only)

Requests with a `CUSTOMER` token automatically return **`403 Forbidden`**.

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/admin/users` | Get all registered users |
| `PUT` | `/api/admin/users/{id}/role?role=ADMIN` | Update user role (`ADMIN` or `CUSTOMER`) |
| `DELETE` | `/api/admin/users/{id}` | Delete a user (`204 No Content`) |
| `POST` | `/api/admin/alerts/test?productId=p1&productName=ESP32&currentStock=3` | Trigger a test WebSocket low-stock alert |

---

## 6. Real-Time Low-Stock Alerts (WebSocket)

- **SockJS Endpoint:** `http://localhost:8082/ws`
- **STOMP Subscribe Topic (Admin Dashboard Only):** `/topic/admin/low-stock`
- **Trigger Condition:** Stock drops to `<= 5`
- **Incoming Alert Payload:**
  ```json
  {
    "productId": "esp32-01",
    "productName": "ESP32 DevKit V1",
    "currentStock": 3,
    "threshold": 5,
    "message": "Low stock alert: ESP32 DevKit V1 has only 3 item(s) left.",
    "timestamp": "2026-11-30T14:25:00.123"
  }
  ```

---

## 7. Standard Error Response Format

All handled errors (`400`, `401`, `403`, `404`) return:
```json
{
  "timestamp": "2026-11-30T14:03:26.590499300",
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid email or password"
}
```
In React/Axios, read error text from `error.response?.data?.message`.

---

## 8. Integration Notes for Team Members

### For Member 1 (Tharushi — React Frontend)
1. Configure Axios with `baseURL: "http://localhost:8082"` and attach `Authorization: Bearer ${localStorage.getItem("token")}` on requests.
2. Save `{ token, id, fullName, email, role }` in `AuthContext` after login/register.
3. Guard `/admin-dashboard` route so only `user?.role === "ADMIN"` can access it.
4. Connect to WebSocket (`/ws`) and subscribe to `/topic/admin/low-stock` **only inside the Admin Dashboard** using `sockjs-client` + `stompjs`.

### For Member 3 (Backend Core E-Commerce)
1. **Product Routes:** `SecurityConfig` already enforces:
   - `GET /api/products/**` -> Public (`permitAll`)
   - `POST / PUT / DELETE /api/products/**` -> `ADMIN` only
2. **Low-Stock Trigger:** Inject `StockAlertService` into your Order/Product service and call:
   ```java
   stockAlertService.checkAndSendLowStockAlert(product.getId(), product.getName(), product.getStockQuantity());
   ```
   right after decrementing product stock.
3. **PayHere Webhook:** When adding the PayHere server notification endpoint (e.g. `POST /api/payments/notify`), add it to `.permitAll()` in `SecurityConfig.java` because PayHere servers do not send a JWT.
4. **Logged-in User in Orders:** Read the authenticated user's email from `Authentication.getName()` (which matches `User.email` in MongoDB).
