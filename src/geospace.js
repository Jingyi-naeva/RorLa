'use strict';
/* 方向地理 + 经纬度时区 + 星空天文全科科目 */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./geospace_topics')(course.P);
module.exports = course;
