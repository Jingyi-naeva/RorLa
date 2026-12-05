'use strict';
/* 100%判断力 - 只拿对的、有证据的参考来面对任何问题和事情（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./judge_topics')(course.P);
module.exports = course;
