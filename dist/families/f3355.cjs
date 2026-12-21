const {createElement}=require("react");
const {LinearTimeClockOneThirty}=require("../icons/LinearTimeClockOneThirty.cjs");
const styles={linear:LinearTimeClockOneThirty};
function ClockOneThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockOneThirty=ClockOneThirty;
