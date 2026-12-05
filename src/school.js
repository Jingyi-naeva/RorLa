'use strict';
/* 小学到中学全科补强 - 语文/数学/英语/自然/地理/中学各科/学习方法/自查（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./school_topics')(course.P);
module.exports = course;
