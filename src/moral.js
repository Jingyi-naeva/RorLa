'use strict';
/* 道德与真相科目：道德未必正义、规定为了秩序、判断未必清/所见未必实、睁一只眼闭一只眼、谎言与真相互拉、道破真相者（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./moral_topics')(course.P);
module.exports = course;
