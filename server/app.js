var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

const cors = require("cors");
var indexRouter = require('./routes/index');
var todoRouter = require('./routes/todos');
const AuthService = require('./service/AuthService');
const ToDoService = require('./service/ToDoService');

const userModel = require('./model/userModel');

var app = express();

app.locals.model = {
  users : userModel,
}

app.locals.services = {
  auth: new AuthService(app.locals.model),
  todo : new ToDoService(app.locals.model.users),
}

app.use(cors({
  origin: "http://localhost:5173",
  ptionsSuccessStatus: 200,
  credentials: true
}));

const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://sudo93:sudo93@training.urq3yob.mongodb.net/users?appName=training')

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/', todoRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.status(err.status || 500).json({
    message: err.message,
    error: req.app.get("env") === "development" ? err : {}
  });
});
module.exports = app;
