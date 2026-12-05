'use strict';
/* 星座与生肖科目：十二星座+十二生肖+年份人格分层，全部标注"文化娱乐，不是科学"（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./astro_topics')(course.P);
module.exports = course;
