'use strict';
/* 动物大百科 - 哺乳/鸟/爬行/两栖/鱼/昆虫/甲壳/软体/家宠（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./animals_topics')(course.P);
module.exports = course;
