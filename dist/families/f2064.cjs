const {createElement}=require("react");
const {LinearCalendarCalendarCheck}=require("../icons/LinearCalendarCalendarCheck.cjs");
const styles={linear:LinearCalendarCalendarCheck};
function CalendarCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarCheck=CalendarCheck;
