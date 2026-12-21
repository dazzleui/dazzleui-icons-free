const {createElement}=require("react");
const {LinearTimeClockThreeThirty}=require("../icons/LinearTimeClockThreeThirty.cjs");
const styles={linear:LinearTimeClockThreeThirty};
function ClockThreeThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockThreeThirty=ClockThreeThirty;
