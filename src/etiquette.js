'use strict';
/* 尴尬行为与错误行为认知 + 自我行为觉察科目（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./etiquette_topics')(course.P);
module.exports = course;
