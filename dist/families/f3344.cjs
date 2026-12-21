const {createElement}=require("react");
const {LinearTimeClockEight}=require("../icons/LinearTimeClockEight.cjs");
const styles={linear:LinearTimeClockEight};
function ClockEight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockEight=ClockEight;
