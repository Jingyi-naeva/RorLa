'use strict';
/* 点子与证据科目：记点子、善用点子回答，但绝不拿虚假/伤人/犯罪/迷惑信息给用户 */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./ideas_topics')(course.P);
module.exports = course;
