const {createElement}=require("react");
const {LinearCalendarCalendarDay}=require("../icons/LinearCalendarCalendarDay.cjs");
const styles={linear:LinearCalendarCalendarDay};
function CalendarDay({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarDay=CalendarDay;
