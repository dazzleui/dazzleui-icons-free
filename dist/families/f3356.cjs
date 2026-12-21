const {createElement}=require("react");
const {LinearTimeClockOne}=require("../icons/LinearTimeClockOne.cjs");
const styles={linear:LinearTimeClockOne};
function ClockOne({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockOne=ClockOne;
