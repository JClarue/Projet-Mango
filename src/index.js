const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');

const collection = require('./config');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
//use EJS as the view engine
app.set('view engine', 'ejs');

app.use(express.static("public"));

app.get('/', (req, res) => {
  res.render('login');
});

app.get('/signup', (req, res) => {
  res.render('signup');
});
//register user
app.post('/signup', async (req, res) => {
 
  const data= {
    email: req.body.email,
    password:req.body.password
  }
  //on regarde si l'utilisateur existe déjà
  const user = await collection.findOne({ email: data.email });
  if (user) {
   res.send('Cet utilisateur existe déjà');
  }else{
  //protection du mot de passe
  const salt = 10;
  const hashedPassword = await bcrypt.hash(data.password, salt);

  data.password = hashedPassword;

  const userdata= await collection.insertMany(data);
  console.log(userdata);
  }
});

app.post('/login', async (req, res) => {
  try {
    const checkUser = await collection.findOne({ email: req.body.email });
    if (!checkUser) {
     res.send('Courriel ou mot de passe invalide');
    }
    const isPasswordValid = await bcrypt.compare(req.body.password, checkUser.password);
    if (isPasswordValid) {
      res.render("home");
    } else {
      res.send('Courriel ou mot de passe invalide');
    }
   
  }
  catch
  {

    res.send('Un erreur est survenue lors de la connexion');
  }

});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
