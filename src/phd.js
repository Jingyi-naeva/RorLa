'use strict';
/* 博士前沿科目 - 独立的高深课程（lv=6） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./phd_topics')(course.P);
module.exports = course;
