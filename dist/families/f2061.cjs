const {createElement}=require("react");
const {LinearCalendarCalendarAlt}=require("../icons/LinearCalendarCalendarAlt.cjs");
const styles={linear:LinearCalendarCalendarAlt};
function CalendarAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarAlt=CalendarAlt;
