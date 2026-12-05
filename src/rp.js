'use strict';
/* 角色扮演与虚拟世界 - 认清现实与虚构、绝不唬弄用户（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./rp_topics')(course.P);
module.exports = course;
