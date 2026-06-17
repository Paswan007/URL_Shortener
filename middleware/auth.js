const {getUser} = require("../service/auth");


async function restrictTologgedinUserOnly(req,res,next){
  const userUid = req.headers["authorization"];

  if(!userUid) return res.redirect("/login");
  const token = userUid.split("Bearer ")[1]; // "Bearer 3dkd....."
  const user = getUser(token);

  if(!user) return res.redirect("/login");

  req.user = user;
  next();
}

async function checkAuth(req, res, next) {
 
 
  const userUid = req.headers["authorization"];
  
  const token = userUid.split("Bearer ")[1];

 
  if (!userUid) {
    req.user = null;
    return next(); 
  }

  const user = getUser(token);
  req.user = user;
  next();
}

module.exports = {
  restrictTologgedinUserOnly,
  checkAuth,
};

