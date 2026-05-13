import { Schema, model } from "mongoose";

    const employeesSchema = new Schema({
        name: {type: String},
        lastName: {type: String},
        email: {type: String},
        password: {type: String},
        poaition: {type: String},
        phone: {type: Number},
        isAvailable: {type: Boolean}
    }, {
        timestamps: true,
        strict: false
    }); 
    export default model("Employee", employeesSchema);