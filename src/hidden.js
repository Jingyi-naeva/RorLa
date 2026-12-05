'use strict';
/* 隐藏可能性思维 + 防诱饵铁律（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./hidden_topics')(course.P);
module.exports = course;
