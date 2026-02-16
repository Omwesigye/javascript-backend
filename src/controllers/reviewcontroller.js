import { createReviewQuery } from '../queries/review.queries.js';

export const createReview = async (req, res) => {
  const { rating, comment, menu_item_id } = req.body;
  const user_id = req.user.id;

  try {
    const result = await createReviewQuery(rating, comment, user_id, menu_item_id);
    res.status(201).json({ status: 'success', data: result.rows[0] });
  } catch (err) {
    if (err.code === '23505') { // unique violation
      return res.status(400).json({ status: 'error', message: 'You have already reviewed this item.' });
    }
    res.status(500).json({ status: 'error', message: err.message });
  }
};

/*"export const getReviewsByMenuItem = async (req, res) => {
  const { menu_item_id } = req.params;
  try {
    const result = await getReviewsByMenuItemQuery(menu_item_id);
    res.status(200).json({ status: 'success', data: result.rows });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
};
*/
