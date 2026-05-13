import express from "express";
import customerRoutes from "./src/routes/customer.js";
import registerCustomerRoutes from "./src/routes/registerCustomer.js"
import employeeRoutes from "./src/routes/employees.js"
import registerEmployeeRoutes from "./src/routes/registerEmployee.js"

import cookieParser from "cookie-parser";


const app = express();


app.use(cookieParser());

app.use(express.json());

app.use("/api/customers", customerRoutes);
app.use("/api/registerCustomer", registerCustomerRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/registerEmployee", registerEmployeeRoutes)

export default app;
