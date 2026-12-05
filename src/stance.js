'use strict';
/* 自主站边判断 - 可中立则中立，涉及伤害则坚定站边（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./stance_topics')(course.P);
module.exports = course;
