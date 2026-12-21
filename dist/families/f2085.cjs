const {createElement}=require("react");
const {LinearCalendarCalendars}=require("../icons/LinearCalendarCalendars.cjs");
const styles={linear:LinearCalendarCalendars};
function Calendars({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Calendars=Calendars;
