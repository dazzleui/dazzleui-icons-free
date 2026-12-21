const {createElement}=require("react");
const {LinearCalendarCalendarCircleExclamation}=require("../icons/LinearCalendarCalendarCircleExclamation.cjs");
const styles={linear:LinearCalendarCalendarCircleExclamation};
function CalendarCircleExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarCircleExclamation=CalendarCircleExclamation;
