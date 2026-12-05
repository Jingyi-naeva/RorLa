'use strict';
/* 世界历史 - 各国古今重大事件（独立科目，每条含起因→经过→结论） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./history_topics')(course.P);
require('./history_topics2')(course.P);
require('./history_topics3')(course.P);
module.exports = course;
