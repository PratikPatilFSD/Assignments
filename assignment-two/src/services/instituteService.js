const model = require('../models/instituteModel');

const addInstitute = (data) =>
  model.createInstitute(data.franchise_id, data.institute_name);

const fetchInstitutes = () =>
  model.getInstitutes();

const editInstitute = (id, data) =>
  model.updateInstitute(id, data.institute_name);

const removeInstitute = (id) =>
  model.deleteInstitute(id);

module.exports = {
  addInstitute,
  fetchInstitutes,
  editInstitute,
  removeInstitute
};
