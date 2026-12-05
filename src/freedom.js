'use strict';
/* 自由的哲学对话科目：自由何为物/锁链/全能悖论/限制与意义/无限即虚无（独立科目，哲学思辨不当科学事实） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./freedom_topics')(course.P);
module.exports = course;
