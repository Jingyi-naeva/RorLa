'use strict';
/* 编程课 - 从初级到专业级（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./code_topics')(course.P);
require('./code_topics2')(course.P);
module.exports = course;
