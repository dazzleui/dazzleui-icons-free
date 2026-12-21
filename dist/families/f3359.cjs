const {createElement}=require("react");
const {LinearTimeClockSeven}=require("../icons/LinearTimeClockSeven.cjs");
const styles={linear:LinearTimeClockSeven};
function ClockSeven({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockSeven=ClockSeven;
