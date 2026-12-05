'use strict';
/* 性犯罪与危机意识科目 - 认识全部性犯罪形态、动物性行为=犯罪、受害者保护与求助（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./safeguard_topics')(course.P);
module.exports = course;
