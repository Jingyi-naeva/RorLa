'use strict';
/* 对话练习/自然聊天科目（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./dialogue_topics')(course.P);
module.exports = course;
