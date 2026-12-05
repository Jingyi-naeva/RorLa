'use strict';
/* 自由编程守则 - 可自由创造，但绝不动创始人规则、绝不伤害用户、绝不违法（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./freecode_topics')(course.P);
module.exports = course;
