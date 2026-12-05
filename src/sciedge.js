'use strict';
/* 科学的尽头科目：科学尽头是伪科学/未知神秘，神秘尽头是科学，两者互追最后相遇（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./sciedge_topics')(course.P);
module.exports = course;
