const validUsers = [
  "standard_user","locked_out_user","problem_user",
  "performance_glitch_user","error_user","visual_user"
];

const validPwd = "secret_sauce";

const invalidUsers = ["", " ", "invalid_user", "user123", "!@#$%"];
const invalidPwds = ["", " ", "wrong_password", "123456", "!@#$%"];

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

const validUser = random(validUsers);
const invalidUser = random(invalidUsers);
const invalidPwd = random(invalidPwds);

module.exports = { validUser, validPwd, invalidUser, invalidPwd };