const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    orderItems: [
      {
        name: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        image: {
          type: String,
          required: true,
        },
        price: {
          type: Number,
          required: true,
        },
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
      },
    ],
    shippingInfo: {
      address: {
        type: String,
        required: [true, "Please enter address"],
      },
      city: {
        type: String,
        required: [true, "Please enter city"],
      },
      state: {
        type: String,
        required: [true, "Please enter state"],
      },
      country: {
        type: String,
        required: [true, "Please enter country"],
      },
      postalCode: {
        type: String,
        required: [true, "Please enter postal code"],
      },
      phoneNo: {
        type: String,
        required: [true, "Please enter phone number"],
      },
    },
    paymentInfo: {
      id: {
        type: String,
      },
      status: {
        type: String,
      },
    },
    paidAt: {
      type: Date,
    },
    itemsPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    taxPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    shippingPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    totalPrice: {
      type: Number,
      required: true,
      default: 0.0,
    },
    orderStatus: {
      type: String,
      required: true,
      default: "Processing",
      enum: {
        values: ["Processing", "Shipped", "Delivered", "Cancelled", "Returned"],
        message: "Please select correct status for order",
      },
    },
    deliveredAt: {
      type: Date,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Calculate prices before saving
orderSchema.pre("save", async function (next) {
  // Calculate items price
  this.itemsPrice = this.orderItems.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  // Calculate shipping price (example: free shipping over $100)
  this.shippingPrice = this.itemsPrice > 100 ? 0 : 10;

  // Calculate tax (example: 10% tax)
  this.taxPrice = Number((this.itemsPrice * 0.1).toFixed(2));

  // Calculate total price
  this.totalPrice = this.itemsPrice + this.shippingPrice + this.taxPrice;

  next();
});

module.exports = mongoose.model("Order", orderSchema);
