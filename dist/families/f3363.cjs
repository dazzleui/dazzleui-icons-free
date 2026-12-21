const {createElement}=require("react");
const {LinearTimeClockSnooze}=require("../icons/LinearTimeClockSnooze.cjs");
const styles={linear:LinearTimeClockSnooze};
function ClockSnooze({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockSnooze=ClockSnooze;
