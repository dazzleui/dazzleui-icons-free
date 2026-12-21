const {createElement}=require("react");
const {LinearTimeClockFourThirty}=require("../icons/LinearTimeClockFourThirty.cjs");
const styles={linear:LinearTimeClockFourThirty};
function ClockFourThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockFourThirty=ClockFourThirty;
