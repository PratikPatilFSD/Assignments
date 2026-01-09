const service = require('../services/classService');

const createClass = async (req, res) => {
  const { institute_id, class_name } = req.body;

  if (!institute_id || !class_name) {
    return res.status(400).json({
      success: false,
      error: 'institute_id and class_name are required'
    });
  }

  try {
    await service.addClass(req.body);
    res.status(201).json({ success: true, message: 'Class created' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const getClasses = async (req, res) => {
  try {
    const result = await service.fetchClasses();
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const updateClass = async (req, res) => {
  const { class_name } = req.body;

  if (!class_name) {
    return res.status(400).json({
      success: false,
      error: 'class_name is required'
    });
  }

  try {
    await service.editClass(req.params.id, req.body);
    res.json({ success: true, message: 'Class updated' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteClass = async (req, res) => {
  try {
    await service.removeClass(req.params.id);
    res.json({ success: true, message: 'Class deleted' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  createClass,
  getClasses,
  updateClass,
  deleteClass
};
