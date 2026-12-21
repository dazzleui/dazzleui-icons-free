const {createElement}=require("react");
const {LinearTimeClockFiveThirty}=require("../icons/LinearTimeClockFiveThirty.cjs");
const styles={linear:LinearTimeClockFiveThirty};
function ClockFiveThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockFiveThirty=ClockFiveThirty;
