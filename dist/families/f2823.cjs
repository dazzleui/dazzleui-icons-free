const {createElement}=require("react");
const {LinearHalloweenHalloweenCalendar}=require("../icons/LinearHalloweenHalloweenCalendar.cjs");
const styles={linear:LinearHalloweenHalloweenCalendar};
function HalloweenCalendar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HalloweenCalendar=HalloweenCalendar;
