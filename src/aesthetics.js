'use strict';
/* 美学科目：什么是美、什么是不美、全部艺术门类的美（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./aesthetics_topics')(course.P);
module.exports = course;
