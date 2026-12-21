const {createElement}=require("react");
const {LinearTimeAlarmClockAlt}=require("../icons/LinearTimeAlarmClockAlt.cjs");
const styles={linear:LinearTimeAlarmClockAlt};
function AlarmClockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlarmClockAlt=AlarmClockAlt;
