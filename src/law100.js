'use strict';
/* 100国法律总览 - 红线+各国特色+谨慎判断（独立科目，课程引擎自动深学+自考判合格） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./law100_topics')(course.P);
module.exports = course;
