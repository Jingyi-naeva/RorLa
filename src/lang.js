'use strict';
/* 语言学习 - 多语言识别、学习方法、跨语言防混淆（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./lang_topics')(course.P);
module.exports = course;
