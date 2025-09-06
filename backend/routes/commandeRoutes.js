const express = require('express');
const router = express.Router();
const {
  getCommandes,
  getCommande,
  createCommande,
  updateCommande,
  deleteCommande,
  payerReste
} = require('../controllers/commandeController');

const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

// All routes are protected
router.route('/')
  .get(protect, getCommandes)
  .post(protect, upload.fields([
    { name: 'modele', maxCount: 1 },
    { name: 'tissu', maxCount: 1 }
  ]), createCommande);

router.route('/:id')
  .get(protect, getCommande)
  .put(protect, upload.fields([
    { name: 'modele', maxCount: 1 },
    { name: 'tissu', maxCount: 1 }
  ]), updateCommande)
  .delete(protect, deleteCommande);

// Route spécifique pour marquer le reste comme payé
router.put('/:id/payer-reste', protect, payerReste);

module.exports = router;
