const error = (message) => {
  console.error(message);
};

const calculateDiscount = (price, discount) => {
  if (typeof price !== "number" || price < 0) {
    exports.error("Invalid price: must be a non-negative number");
    return null;
  }

  if (typeof discount !== "number" || discount < 0 || discount > 100) {
    exports.error("Invalid discount: must be a number between 0 and 100");
    return null;
  }

  const discountedPrice = price - (price * discount) / 100;
  return Math.round(discountedPrice * 100) / 100;
};

exports.error = error;
exports.calculateDiscount = calculateDiscount;