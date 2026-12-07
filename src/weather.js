'use strict';
/* 天气 + 气候 + 气候变化 + 四季及其成因 全科科目 */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./weather_topics')(course.P);
module.exports = course;
