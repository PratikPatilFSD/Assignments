const service = require('../services/parentService');

const createParent = async (req, res) => {
  const { institute_id, parent_name, phone } = req.body;

  if (!institute_id || !parent_name || !phone) {
    return res.status(400).json({
      success: false,
      error: 'institute_id, parent_name and phone are required'
    });
  }

  try {
    await service.addParent(req.body);
    res.status(201).json({ success: true, message: 'Parent created' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const getParents = async (req, res) => {
  try {
    const result = await service.fetchParents();
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const updateParent = async (req, res) => {
  const { parent_name, phone } = req.body;

  if (!parent_name || !phone) {
    return res.status(400).json({
      success: false,
      error: 'parent_name and phone are required'
    });
  }

  try {
    await service.editParent(req.params.id, req.body);
    res.json({ success: true, message: 'Parent updated' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteParent = async (req, res) => {
  try {
    await service.removeParent(req.params.id);
    res.json({ success: true, message: 'Parent deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  createParent,
  getParents,
  updateParent,
  deleteParent
};
