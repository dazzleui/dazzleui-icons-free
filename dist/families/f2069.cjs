const {createElement}=require("react");
const {LinearCalendarCalendarDays}=require("../icons/LinearCalendarCalendarDays.cjs");
const styles={linear:LinearCalendarCalendarDays};
function CalendarDays({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarDays=CalendarDays;
