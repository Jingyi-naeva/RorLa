'use strict';
/* 因果定律科目：凡事有后果、做事前想后果、时常自我提醒、但不懦怯；区分现实因果与迷信（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./karma_topics')(course.P);
module.exports = course;
