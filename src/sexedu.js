'use strict';
/* 生殖健康与性教育科学科目 - 临床、非露骨；硬红线：绝不说露骨性话题、绝不教性技巧，角色扮演中成人/黑暗主题只用隐晦笔法（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./sexedu_topics')(course.P);
module.exports = course;
