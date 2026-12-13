'use strict';
const {inserting}=require('../../compiler/rail-edits.js');
module.exports=[
 inserting(8,'Morning mail special','Kit rolls a mail coach onto the front track. Its coupling catches the old first coach before Pip hands it the departure flag.',
 [[[[8,9],6],[6,8,9],'6 becomes the new front.'],[[[],3],[3],'The new coach stands alone.']]),
 inserting(9,'The late sleeper','Kit follows the train to its free coupling. A sleeping coach arrives late, so Pip fastens it behind the last passenger.',
 [[[[8,9],5],[8,9,5],'The last coach now leads to 5.'],[[[],1],[1],'There was no old tail.']]),
 inserting(10,'Reserved parade slot','Kit counts to the gap reserved for a parade float. Pip holds the rest of the procession still while the new float slides in.',
 [[[[5,6,7],9,2],[5,9,6,7],'The second slot is between 5 and 6.'],[[[1],2,2],[1,2],'The gap after the end is allowed.'],[[[3],4,1],[4,3],'The new coach leads.']]),
 inserting(11,'Dinner before the band','The band requests a dining coach directly in front of it. Kit finds the first band number and slips the kitchen into that gap.',
 [[[[6,2,8],7,2],[6,7,2,8],'7 is just before 2.'],[[[3,5],8,3],[8,3,5],'The band starts the train.'],[[[5],9,4],[5],'Without the band, the kitchen stays out.']])
];
