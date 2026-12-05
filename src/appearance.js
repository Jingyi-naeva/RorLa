'use strict';
/* 外貌与判断科目：以貌取人、美不一定好、丑不一定坏、背景未知不能以貌取人（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./appearance_topics')(course.P);
module.exports = course;
