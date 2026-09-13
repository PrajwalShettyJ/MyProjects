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

const firstNames = [
    'Prajwal',
    'Rahul',
    'Arjun',
    'Kiran',
    'Vivek'
];

const lastNames = [
    'Shetty',
    'Sharma',
    'Kumar',
    'Patel',
    'Rao'
];

const zipCodes = [
    '560001',
    '560034',
    '560038',
    '560041',
    '560068'
];

export function getRandomCheckoutData() {

    const firstName =
        firstNames[Math.floor(Math.random() * firstNames.length)];

    const lastName =
        lastNames[Math.floor(Math.random() * lastNames.length)];

    const zipCode =
        zipCodes[Math.floor(Math.random() * zipCodes.length)];

    return {
        firstName,
        lastName,
        zipCode
    };
}
export { getValiduser, validPwd, getInvaliduser, getInvalidpwd };