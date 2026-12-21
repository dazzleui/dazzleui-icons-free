const {createElement}=require("react");
const {LinearCalendarCalendarWeek}=require("../icons/LinearCalendarCalendarWeek.cjs");
const styles={linear:LinearCalendarCalendarWeek};
function CalendarWeek({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarWeek=CalendarWeek;
