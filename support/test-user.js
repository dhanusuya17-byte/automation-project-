const { randomUUID } = require("node:crypto");
const { readTestData } = require("../test-data/read-test-data");

function createUniqueEmail(prefix) {
  return `${prefix}.${Date.now()}.${randomUUID().slice(0, 8)}@example.com`;
}

function loadAccountData(dataSet) {
  const registration = readTestData("Registration", dataSet);
  const login = readTestData("Login", dataSet);
  if (registration.password !== login.password) {
    throw new Error(`Password mismatch between Registration and Login data for "${dataSet}".`);
  }
  return {
    firstName: registration.firstName,
    lastName: registration.lastName,
    email: createUniqueEmail(registration.emailPrefix),
    password: registration.password,
  };
}

module.exports = { loadAccountData };
