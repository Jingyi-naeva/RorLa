'use strict';
/* 宝石与水晶科目：全部宝石和水晶种类、寓意、鉴别基础（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./gems_topics')(course.P);
module.exports = course;
