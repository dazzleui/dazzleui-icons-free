const {createElement}=require("react");
const {LinearCalendarCalendarArrowDown}=require("../icons/LinearCalendarCalendarArrowDown.cjs");
const styles={linear:LinearCalendarCalendarArrowDown};
function CalendarArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarArrowDown=CalendarArrowDown;
