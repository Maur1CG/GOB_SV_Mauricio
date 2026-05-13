   import { Schema, model } from "mongoose";

    const customerSchema = new Schema({
        name: {type: String},
        lastName: {type: String},
        email: {type: String},
        password: {type: String},
        phone: {type: Number},
        address: {type: Number},
        isActive: {type: Boolean}
    }, {
        timestamps: true,
        strict: false
    });

    export default model("Customer", customerSchema);