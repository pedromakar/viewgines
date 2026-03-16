var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('ejs/index', { title: 'Express' });
});

/* GET EJS page. */
router.get('/ejs', function(req, res, next) {
  res.render('ejs/index', { title: 'Express - EJS' });
});

/* GET HBS page. */
router.get('/hbs', function(req, res, next) {
  res.render('hbs/index', { title: 'Express - HBS' });
});

/* GET Pug page. */
router.get('/pug', function(req, res, next) {
  res.render('pug/index', { title: 'Express - Pug' });
});

/* GET EJS about. */
router.get('/ejs/about', function(req, res, next) {
  res.render('ejs/about', { title: 'About EJS' });
});

/* GET HBS about. */
router.get('/hbs/about', function(req, res, next) {
  res.render('hbs/about', { title: 'About HBS' });
});

/* GET Pug about. */
router.get('/pug/about', function(req, res, next) {
  res.render('pug/about', { title: 'About Pug' });
});

/* GET EJS sub1. */
router.get('/ejs/sub1', function(req, res, next) {
  res.render('ejs/sub1', { title: 'EJS Sub1' });
});

/* GET EJS sub2. */
router.get('/ejs/sub2', function(req, res, next) {
  res.render('ejs/sub2', { title: 'EJS Sub2' });
});

/* GET HBS sub1. */
router.get('/hbs/sub1', function(req, res, next) {
  res.render('hbs/sub1', { title: 'HBS Sub1' });
});

/* GET HBS sub2. */
router.get('/hbs/sub2', function(req, res, next) {
  res.render('hbs/sub2', { title: 'HBS Sub2' });
});

/* GET Pug sub1. */
router.get('/pug/sub1', function(req, res, next) {
  res.render('pug/sub1', { title: 'Pug Sub1' });
});

/* GET Pug sub2. */
router.get('/pug/sub2', function(req, res, next) {
  res.render('pug/sub2', { title: 'Pug Sub2' });
});

module.exports = router;
