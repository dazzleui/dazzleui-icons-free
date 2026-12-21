const {createElement}=require("react");
const {LinearCalendarCalendarCircleMinus}=require("../icons/LinearCalendarCalendarCircleMinus.cjs");
const styles={linear:LinearCalendarCalendarCircleMinus};
function CalendarCircleMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarCircleMinus=CalendarCircleMinus;
