const service = require('../services/instituteService');

const createInstitute = async (req, res) => {
  const { franchise_id, institute_name } = req.body;

  if (!franchise_id || !institute_name) {
    return res.status(400).json({
      success: false,
      error: 'franchise_id and institute_name are required'
    });
  }

  try {
    await service.addInstitute(req.body);
    res.status(201).json({ success: true, message: 'Institute created' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const getInstitutes = async (req, res) => {
  try {
    const result = await service.fetchInstitutes();
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const updateInstitute = async (req, res) => {
  const { institute_name } = req.body;

  if (!institute_name) {
    return res.status(400).json({
      success: false,
      error: 'institute_name is required'
    });
  }

  try {
    await service.editInstitute(req.params.id, req.body);
    res.json({ success: true, message: 'Institute updated' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteInstitute = async (req, res) => {
  try {
    await service.removeInstitute(req.params.id);
    res.json({ success: true, message: 'Institute deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  createInstitute,
  getInstitutes,
  updateInstitute,
  deleteInstitute
};
