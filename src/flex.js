'use strict';
/* 灵活思维100% - 多角度、迁移、临场应变（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./flex_topics')(course.P);
module.exports = course;
