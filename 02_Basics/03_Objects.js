// Singleton  =>

// Objects literal

const mySym = Symbol("key1");

const JsUser = {
  name: "Hamza",
  "Full Name": "Hamza Zakriya",
  [mySym]: "key1", // Its using symbol
  // mySym:"key1",         // Its using string
  age: 18,
  location: "Dunyapur",
  email: "hamzazakriya91@gmail.com",
  lastLoginDays: ["Monday", "Sunday"],
};

console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser["Full Name"]);
console.log(JsUser[mySym]);

JsUser.email = "hamza2@gmail.com";
//Object.freeze(JsUser);
JsUser.email = "hamza@micosoftgmail.com";
console.log(JsUser);

JsUser.greeting = function () {
  console.log("Hello JS User");
};
JsUser.greetingTwo = function () {
  console.log(`Hello JS User,${this.name}`);
};

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
