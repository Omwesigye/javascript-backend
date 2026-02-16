import{ getCartItems, addOrUpdateCartItem, updateCartItemQuantity, removeCartItem } from "../queries/cart.queries.js";

export const getCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { items, totalAmount } = await getCartItems(userId);

    res.json({ status: "success", data: { items, totalAmount } });
  } catch (error) {
    next(error);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { menuItemId, quantity } = req.body;

    if (!menuItemId || !quantity) {
      return res
        .status(400)
        .json({ status: "error", message: "menuItemId and quantity required" });
    }

    const cartItem = await addOrUpdateCartItem(userId, menuItemId, quantity);

    res.status(201).json({ status: "success", data: cartItem });
  } catch (error) {
    next(error);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
      return res
        .status(400)
        .json({ status: "error", message: "Quantity must be at least 1" });
    }

    await updateCartItemQuantity(id, quantity);

    // Return only status
    res.json({ status: "success" });
  } catch (error) {
    next(error);
  }
};

export const deleteCartItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    await removeCartItem(id);
    res.json({ status: "success", message: "Item removed from cart" });
  } catch (error) {
    next(error);
  }
};