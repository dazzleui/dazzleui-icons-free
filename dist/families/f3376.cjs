const {createElement}=require("react");
const {LinearTimeHourglassStart}=require("../icons/LinearTimeHourglassStart.cjs");
const styles={linear:LinearTimeHourglassStart};
function HourglassStart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HourglassStart=HourglassStart;
