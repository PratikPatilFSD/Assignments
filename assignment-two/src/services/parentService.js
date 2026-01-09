const model = require('../models/parentModel');

const addParent = (data) =>
  model.createParent(
    data.institute_id,
    data.parent_name,
    data.phone
  );

const fetchParents = () =>
  model.getParents();

const editParent = (id, data) =>
  model.updateParent(id, data.parent_name, data.phone);

const removeParent = (id) =>
  model.deleteParent(id);

module.exports = {
  addParent,
  fetchParents,
  editParent,
  removeParent
};
