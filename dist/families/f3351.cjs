const {createElement}=require("react");
const {LinearTimeClockLines}=require("../icons/LinearTimeClockLines.cjs");
const styles={linear:LinearTimeClockLines};
function ClockLines({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockLines=ClockLines;
