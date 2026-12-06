'use strict';
/* 职业全科科目：什么是职业、全行业职业分类与代表职业、职业道德、选职业（独立科目，纯科普） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./career_topics')(course.P);
module.exports = course;
