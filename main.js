//post
const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

app.post("/user", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  let emailExists = false;

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === req.body.email) {
      emailExists = true;
      break;
    }
  }

  if (emailExists) {
    return res.json({ message: "Email already exists." });
  }

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    age: req.body.age,
    email: req.body.email,
  };

  users.push(newUser);

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.json({ message: "User added successfully." });
});

//patch 
app.patch("/user/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  let found = false;

  for (let i = 0; i < users.length; i++) {
    if (users[i].id == req.params.id) {
      found = true;

      if (req.body.name) {
        users[i].name = req.body.name;
      }

      if (req.body.age) {
        users[i].age = req.body.age;
      }

      if (req.body.email) {
        users[i].email = req.body.email;
      }

      break;
    }
  }

  if (!found) {
    return res.json({ message: "User ID not found." });
  }

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.json({ message: "User updated successfully." });
});

//Delete

app.delete("/user/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  let newUsers = [];
  let found = false;

  for (let i = 0; i < users.length; i++) {
    if (users[i].id == req.params.id) {
      found = true;
    } else {
      newUsers.push(users[i]);
    }
  }

  if (!found) {
    return res.json({ message: "User ID not found." });
  }

  fs.writeFileSync("users.json", JSON.stringify(newUsers, null, 2));

  res.json({ message: "User deleted successfully." });
});

//4 
app.get("/user/getByName", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  let name = req.query.name;

  for (let i = 0; i < users.length; i++) {
    if (users[i].name.toLowerCase() === name.toLowerCase()) {
      return res.json(users[i]);
    }
  }

  res.json({
    message: "User name not found."
  });
});

app.listen(3000, () => {
  console.log("Server is running...");
});


//5 
app.get("/user", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  res.json(users);
});
///6 
app.get("/user/filter", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  let minAge = Number(req.query.minAge);

  let result = [];

  for (let i = 0; i < users.length; i++) {
    if (users[i].age >= minAge) {
      result.push(users[i]);
    }
  }

  if (result.length === 0) {
    return res.json({
      message: "No user found."
    });
  }

  res.json(result);
});

//7
app.get("/user/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  let id = Number(req.params.id);

  for (let i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      return res.json(users[i]);
    }
  }

  res.json({
    message: "User not found."
  });
});
//

//server launch
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});


