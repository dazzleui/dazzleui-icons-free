const {createElement}=require("react");
const {LinearTimeHourglassHalf}=require("../icons/LinearTimeHourglassHalf.cjs");
const styles={linear:LinearTimeHourglassHalf};
function HourglassHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HourglassHalf=HourglassHalf;
