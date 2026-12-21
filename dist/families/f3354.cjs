const {createElement}=require("react");
const {LinearTimeClockNine}=require("../icons/LinearTimeClockNine.cjs");
const styles={linear:LinearTimeClockNine};
function ClockNine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockNine=ClockNine;
