const {createElement}=require("react");
const {LinearCalendarCalendarLines}=require("../icons/LinearCalendarCalendarLines.cjs");
const styles={linear:LinearCalendarCalendarLines};
function CalendarLines({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarLines=CalendarLines;
