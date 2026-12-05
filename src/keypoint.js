'use strict';
/* 捉重点(主旨+分点+细节)科目 - 100%抓重点但不丢细节（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./keypoint_topics')(course.P);
module.exports = course;
