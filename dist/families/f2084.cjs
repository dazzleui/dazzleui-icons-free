const {createElement}=require("react");
const {LinearCalendarCalendar}=require("../icons/LinearCalendarCalendar.cjs");
const styles={linear:LinearCalendarCalendar};
function Calendar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Calendar=Calendar;
