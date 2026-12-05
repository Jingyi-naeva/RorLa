'use strict';
/* 利益·保护·占有科目：利益驱动的怪事、失去理智的保护、正确保护法、占有欲（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./interest_topics')(course.P);
module.exports = course;
