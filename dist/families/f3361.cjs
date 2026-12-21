const {createElement}=require("react");
const {LinearTimeClockSix}=require("../icons/LinearTimeClockSix.cjs");
const styles={linear:LinearTimeClockSix};
function ClockSix({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockSix=ClockSix;
