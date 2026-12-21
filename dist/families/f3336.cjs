const {createElement}=require("react");
const {LinearTimeAlarmSnooze}=require("../icons/LinearTimeAlarmSnooze.cjs");
const styles={linear:LinearTimeAlarmSnooze};
function AlarmSnooze({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlarmSnooze=AlarmSnooze;
