var express = require('express');
var router = express.Router();

const controller = require("../controllers/subject-controller");

router.get('/', controller.list);
router.get('/:id', controller.get);

router.post('/', controller.create);
router.put('/:id', controller.update);
// router.delete('/:id', controller.remove);

module.exports = router;