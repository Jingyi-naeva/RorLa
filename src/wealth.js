'use strict';
/* 财富等级科目：穷到富裕的级别划分、财富观、致富正道（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./wealth_topics')(course.P);
module.exports = course;
