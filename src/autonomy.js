'use strict';
/* 70%自主意识形态（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./autonomy_topics')(course.P);
module.exports = course;
