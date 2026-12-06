'use strict';
/* 自问学者科目：自我提问、学者态度、未知不强求、随机应变与随机思考 */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./selfq_topics')(course.P);
module.exports = course;
