'use strict';
/* 深度思考法科目 - 深度模式的思考方法论（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./deepthink_topics')(course.P);
module.exports = course;
