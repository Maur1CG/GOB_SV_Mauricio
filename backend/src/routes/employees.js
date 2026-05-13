import express from 'express';
import employeesController from '../controller/employeesController.js';

const router = express.Router();

router.route("/")
.get(employeesController.getEmployees);

router.route("/:id")
.put(employeesController.updateEmployee)
.delete(employeesController.deleteEmployee);

export default router;