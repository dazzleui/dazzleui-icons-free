const {createElement}=require("react");
const {LinearTimeHourglassEnd}=require("../icons/LinearTimeHourglassEnd.cjs");
const styles={linear:LinearTimeHourglassEnd};
function HourglassEnd({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HourglassEnd=HourglassEnd;
