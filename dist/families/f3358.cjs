const {createElement}=require("react");
const {LinearTimeClockSevenThirty}=require("../icons/LinearTimeClockSevenThirty.cjs");
const styles={linear:LinearTimeClockSevenThirty};
function ClockSevenThirty({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockSevenThirty=ClockSevenThirty;
