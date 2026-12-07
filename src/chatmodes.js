'use strict';
/* 聊天模式与技巧大全 - 上百种说话模式/聊天技巧/聊天技术 */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./chatmodes_topics')(course.P);
module.exports = course;
