'use strict';
/* 植物学 幼儿园→专业大学毕业级（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./botany_topics')(course.P);
module.exports = course;
