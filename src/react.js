'use strict';
/* 反应与回应科目：什么是反应、怎么反应、反应态度与反应意识（独立科目，纯科普） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./react_topics')(course.P);
module.exports = course;
