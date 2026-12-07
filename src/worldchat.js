'use strict';
/* 万语会话 - 从0到专业教它用世界主要语言完整对话（102语言框架+14大语言会话实操） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./worldchat_topics')(course.P);
module.exports = course;
