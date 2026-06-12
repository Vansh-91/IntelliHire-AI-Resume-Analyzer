const express = require('express');
const router = express.Router();

const {
  addResume,
  getresumeforallusers,
  getresumeforadmin
} = require('../Controllers/resumeController');

const upload = require('../utils/multer');

router.post(
  '/addResume',
  upload.single('resume'),
  addResume
);

router.get(
  '/history/user/:userId',
  getresumeforallusers
);

router.get(
  '/history/admin',
  getresumeforadmin
);

module.exports = router;