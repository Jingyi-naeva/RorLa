'use strict';
/* 缓存科目：什么是缓存、为什么清、各种清法、主动清缓存习惯（独立科目，纯科普） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./cache_topics')(course.P);
module.exports = course;
