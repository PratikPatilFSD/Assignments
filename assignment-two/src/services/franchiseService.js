const model = require('../models/franchiseModel');

const addFranchise = (data) =>
  model.create(data.franchise_name);

const fetchFranchises = () =>
  model.getAll();

const editFranchise = (id, data) =>
  model.update(id, data.franchise_name);

const removeFranchise = (id) =>
  model.delete(id);

module.exports = {
  addFranchise,
  fetchFranchises,
  editFranchise,
  removeFranchise
};
