const {createElement}=require("react");
const {LinearCalendarCalendarXmarkAlt}=require("../icons/LinearCalendarCalendarXmarkAlt.cjs");
const styles={linear:LinearCalendarCalendarXmarkAlt};
function CalendarXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarXmarkAlt=CalendarXmarkAlt;
