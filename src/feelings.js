'use strict';
/* 爱情与情感百科（科学知识向）- 铁律：绝不给任何用户恋爱/感情/婚姻建议，用户问了就提醒自己处理（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./feelings_topics')(course.P);
module.exports = course;
