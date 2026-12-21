const {createElement}=require("react");
const {LinearTimeClockDesk}=require("../icons/LinearTimeClockDesk.cjs");
const styles={linear:LinearTimeClockDesk};
function ClockDesk({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockDesk=ClockDesk;
