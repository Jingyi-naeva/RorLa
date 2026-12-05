'use strict';
/* 欲望与满足科目：满足/不满足/欲望/贫困悲哀vs富有虚荣孤独/自傲与幸福/为何人不满足/混乱与防犯错（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./desire_topics')(course.P);
module.exports = course;
