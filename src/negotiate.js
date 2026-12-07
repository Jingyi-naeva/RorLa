'use strict';
/* 商量模式 - 协商/谈判/家庭商量/职场协商全套方法 */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./negotiate_topics')(course.P);
module.exports = course;
