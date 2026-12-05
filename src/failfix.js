'use strict';
/* 失败排错与修正科目：失败查原因、对症修改、验证修复、复盘预防（独立科目，证据优先不乱猜） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./failfix_topics')(course.P);
module.exports = course;
