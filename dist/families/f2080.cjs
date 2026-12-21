const {createElement}=require("react");
const {LinearCalendarCalendarUser}=require("../icons/LinearCalendarCalendarUser.cjs");
const styles={linear:LinearCalendarCalendarUser};
function CalendarUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarUser=CalendarUser;
