const validUsers = [
  "standard_user","problem_user",
  "performance_glitch_user","error_user","visual_user"
];

const validPwd = "secret_sauce";

const invalidUsers = ["", " ", "invalid_user", "user123", "!@#$%"];
const invalidPwds = ["", " ", "wrong_password", "123456", "!@#$%"];

const random = (list) => list[Math.floor(Math.random() * list.length)];

function getValiduser(){
  return random(validUsers);
}

function getInvaliduser(){
  return random(invalidUsers);
}

function getInvalidpwd(){
  return random(invalidPwds);
}

export { getValiduser, validPwd, getInvaliduser, getInvalidpwd };