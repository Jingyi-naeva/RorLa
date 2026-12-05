'use strict';
/* 混乱与平衡·秩序重启科目：一线之别时规律和规矩重启，任何情况下都可能（独立科目） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./order_topics')(course.P);
module.exports = course;
