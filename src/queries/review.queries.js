import {pool} from '../config/db.js';

// Create a review
export const createReviewQuery = (rating, comment, user_id, menu_item_id) => {
  return pool.query(
    `INSERT INTO reviews (rating, comment, user_id, menu_item_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [rating, comment, user_id, menu_item_id]
  );
};

// Get reviews for a menu item
/*export const getReviewsByMenuItemQuery = (menu_item_id) => {
  return pool.query(
    `SELECT r.*, u.name AS user_name
     FROM reviews r
     JOIN users u ON r.user_id = u.id
     WHERE menu_item_id = $1
     ORDER BY created_at DESC`,
    [menu_item_id]
  );
};*/
