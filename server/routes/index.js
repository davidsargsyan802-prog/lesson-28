var express = require('express');
const { authcontroller } = require('../controller/AuthController');
var router = express.Router();

/* GET user. */
router.get('/user', authcontroller.getUser);

/* POST register info. */
router.post('/user', authcontroller.PostRegInfo);

/* POST login info. */
router.post('/login', authcontroller.PostLoginInfo);
/* POST logout info. */
router.post('/logout', authcontroller.PostLogoutInfo);




module.exports = router;
