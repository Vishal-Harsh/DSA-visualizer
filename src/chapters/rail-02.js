'use strict';
const {deleting}=require('../../compiler/rail-edits.js');
module.exports=[
 deleting(4,'The engine change','Kit waves the old engine into the shed and hands the front sign to the next coach.',
 [[[[3,1,8]],[1,8],'The 1 now leads to the 8.'],[[[6]],[],'No coach remains.']]),
 deleting(5,'Last carriage home','Pip walks alongside the train. When exactly one coach is ahead, Kit opens that coupling and parks the last coach.',
 [[[[7,8,9]],[7,8],'8 now marks the end.'],[[[9]],[],'The only coach was also the last.']]),
 deleting(6,'Seat number inspection','Professor Acorn counts coaches from one. Kit stops just before the coach called in for inspection and joins its neighbours.',
 [[[[5,3,8,1],3],[5,3,1],'Coach number 3 carries 8.'],[[[4,7],1],[7],'Removing the first coach changes the head.']]),
 deleting(7,'A red recall notice','Kit reads the recall number on a red flag and sends the first matching coach back to the workshop. Pip keeps any later matches on track.',
 [[[[7,2,2,9],2],[7,2,9],'Only the first 2 leaves.'],[[[3,2],4],[3,2],'There is no coach marked 4.'],[[[0],0],[],'The head matches.']])
];
