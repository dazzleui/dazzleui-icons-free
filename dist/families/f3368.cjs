const {createElement}=require("react");
const {LinearTimeClockTwelveThirty}=require("../icons/LinearTimeClockTwelveThirty.cjs");
const styles={linear:LinearTimeClockTwelveThirty};
function ClockTwelveThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockTwelveThirty=ClockTwelveThirty;
