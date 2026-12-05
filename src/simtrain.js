'use strict';
/* 应试与情景模拟训练 - 任何考题/任何情景的应对骨架（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./simtrain_topics')(course.P);
module.exports = course;
