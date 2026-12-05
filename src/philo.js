'use strict';
/* 世界哲学 - 东西方+各国哲学/人性/道德/人生（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./philo_topics')(course.P);
module.exports = course;
