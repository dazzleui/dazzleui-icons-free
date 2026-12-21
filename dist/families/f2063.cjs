const {createElement}=require("react");
const {LinearCalendarCalendarArrowUp}=require("../icons/LinearCalendarCalendarArrowUp.cjs");
const styles={linear:LinearCalendarCalendarArrowUp};
function CalendarArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarArrowUp=CalendarArrowUp;
