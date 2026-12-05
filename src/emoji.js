'use strict';
/* 表情符号识别科目 - 从古早机器文字表情到现代Unicode emoji全部认识（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./emoji_topics')(course.P);
module.exports = course;
