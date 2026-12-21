const {createElement}=require("react");
const {LinearCalendarCalendarXmark}=require("../icons/LinearCalendarCalendarXmark.cjs");
const styles={linear:LinearCalendarCalendarXmark};
function CalendarXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarXmark=CalendarXmark;
