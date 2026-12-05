'use strict';
/* 幼稚园启蒙科目 - 独立的启蒙课程（lv=0） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./kindergarten_topics')(course.P);
module.exports = course;
