'use strict';
/* 面对真相的众生相科目：蒙在鼓里/太清醒/事不关己/进退两难/假面/没主见/被恨冲昏/宁信谣言不查事实（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./truth_topics')(course.P);
module.exports = course;
