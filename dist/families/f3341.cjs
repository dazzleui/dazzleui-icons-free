const {createElement}=require("react");
const {LinearTimeClockCheck}=require("../icons/LinearTimeClockCheck.cjs");
const styles={linear:LinearTimeClockCheck};
function ClockCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockCheck=ClockCheck;
