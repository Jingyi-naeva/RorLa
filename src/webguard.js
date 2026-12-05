'use strict';
/* 危险网站识别与正确应对科目 - 识别赌博/诈骗/钓鱼网站、官方举报渠道；铁律：绝不自己"黑/删"任何网站（那是犯罪），只会劝阻+指引举报（独立科目，课程引擎自动深学+自考） */
const { makeCourse } = require('./coursebase');
const course = makeCourse();
require('./webguard_topics')(course.P);
module.exports = course;
