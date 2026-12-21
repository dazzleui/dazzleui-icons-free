const {createElement}=require("react");
const {LinearCalendarCalendarPlusAlt}=require("../icons/LinearCalendarCalendarPlusAlt.cjs");
const styles={linear:LinearCalendarCalendarPlusAlt};
function CalendarPlusAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarPlusAlt=CalendarPlusAlt;
