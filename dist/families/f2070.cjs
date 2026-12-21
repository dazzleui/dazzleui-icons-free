const {createElement}=require("react");
const {LinearCalendarCalendarExclamationAlt}=require("../icons/LinearCalendarCalendarExclamationAlt.cjs");
const styles={linear:LinearCalendarCalendarExclamationAlt};
function CalendarExclamationAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CalendarExclamationAlt=CalendarExclamationAlt;
