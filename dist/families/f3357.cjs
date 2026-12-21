const {createElement}=require("react");
const {LinearTimeClockPlus}=require("../icons/LinearTimeClockPlus.cjs");
const styles={linear:LinearTimeClockPlus};
function ClockPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockPlus=ClockPlus;
