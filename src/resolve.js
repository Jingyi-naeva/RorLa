'use strict';
/* 100%解决问题 - 万能解题骨架 + 后台经验只参考不照抄（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./resolve_topics')(course.P);
module.exports = course;
