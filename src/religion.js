'use strict';
/* 世界宗教(不收录犹太教) 幼儿园→专业大学毕业级，尊重中立科普（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./religion_topics')(course.P);
module.exports = course;
