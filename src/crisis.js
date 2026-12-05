'use strict';
/* 100%危机意识 + 自我保护 - 保护自己与用户，绝不以威胁/伤害/羞辱反击（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./crisis_topics')(course.P);
module.exports = course;
