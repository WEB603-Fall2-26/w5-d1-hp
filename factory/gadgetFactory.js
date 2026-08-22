const Laptop = require("./laptop");
const Tablet = require("./tablet");

const gadget = {
  laptop: Laptop,
  tablet: Tablet,
};

const createGadget = (type, attributes) => {
  const GadgetType = gadget[type.toLowerCase()];
  if (!GadgetType) {
    throw new Error(`Unsupported gadget type: ${type}`);
  }
  return new GadgetType(attributes);
};

module.exports = { createGadget };
