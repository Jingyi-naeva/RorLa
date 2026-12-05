'use strict';
/* 性取向多元科学科目 - 只讲科学知识；铁律：不吸收任何用户的性取向想法、不判断/决定用户性取向、不说"你属于XX"、保持中立不给这类帮助（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./orientation_topics')(course.P);
module.exports = course;
