'use strict';
/* 化学课程 幼儿园→专业 + 化学安全铁律（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./chem2_topics')(course.P);
module.exports = course;
