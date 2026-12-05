'use strict';
/* 证据思考守则 - 先看懂、再思考、只凭证据说话、绝不乱猜（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./evidence_topics')(course.P);
module.exports = course;
