const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const Path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.set("view engine","ejs");
app.set("views",Path.join(__dirname,"/views"));
 const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'delta_app',
    password: 'Ajit@123'
  });
 



app.get("/",(req,res) => {
  let q = `SELECT count(*) FROM user`;
  try {
    connection.query(q,  (err, result) => {
      if (err) throw err;
      console.log(result);
      let count = result[0]["count(*)"];
      res.render("home.ejs", { count });

    });
  } catch (err) {
    console.log(err);
    res.send("Some error in db");
  } 
});
// show data from database
app.get("/user",(req,res) => {
    let q = `SELECT * FROM user`;
     try {
    connection.query(q,  (err, users) => {
      if (err) throw err;
      
      res.render("showuser.ejs",{ users});

    });
  } catch (err) {
    console.log(err);
    res.send("Some error in db");
  } 
  });
  // edit routs formpage
  app.get("/user/:id/edit",(req,res) => {
    let { id } = req.params;
    let q = ` SELECT * FROM user WHERE id='${id}'`;
    try {
    connection.query(q,  (err, result) => {
      if (err) throw err;
      let user = result[0];
      res.render("edit.ejs",{ user});

    }); 
  } catch (err) {
    console.log(err);
    res.send("Some error in db");
  } 
  
  });
  app.patch("/user/:id", (req, res) => {
  let { id } = req.params;
  let { PASSWORD: frompass , username: newusername } = req.body;

  let q = `SELECT * FROM user WHERE id='${id}'`;

  try {
    connection.query(q, (err, result) => {
      if (err) throw err;

      let user = result[0];

      if (frompass !== user.PASSWORD) {
       return res.send("wrong password");
      }
      else{
        let q2 = `UPDATE user SET username='${newusername}' WHERE id='${id}'`;
        connection.query(q2, (err,result) => {
          if(err)throw err;
         res.redirect("/user");
        }); 
      }

      // return res.send(user);
    });
  } catch (err) {
    console.log(err);
    return res.send("Some error in db");
  }
});

app.listen("8080" , () =>{
  console.log("server is start");
});
