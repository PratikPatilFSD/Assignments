const service = require('../services/franchiseService');

const createFranchise = async (req, res) => {
  const { franchise_name } = req.body;

  if (!franchise_name) {
    return res.status(400).json({
      success: false,
      error: 'franchise_name is required'
    });
  }

  try {
    await service.addFranchise(req.body);
    res.status(201).json({ success: true, message: 'Franchise created' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const getFranchises = async (req, res) => {
  try {
    const result = await service.fetchFranchises();
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const updateFranchise = async (req, res) => {
  const { franchise_name } = req.body;

  if (!franchise_name) {
    return res.status(400).json({
      success: false,
      error: 'franchise_name is required'
    });
  }

  try {
    await service.editFranchise(req.params.id, req.body);
    res.json({ success: true, message: 'Franchise updated' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteFranchise = async (req, res) => {
  try {
    await service.removeFranchise(req.params.id);
    res.json({ success: true, message: 'Franchise deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  createFranchise,
  getFranchises,
  updateFranchise,
  deleteFranchise
};
