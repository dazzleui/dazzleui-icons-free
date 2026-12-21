const {createElement}=require("react");
const {LinearTimeAlarmClock}=require("../icons/LinearTimeAlarmClock.cjs");
const styles={linear:LinearTimeAlarmClock};
function AlarmClock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AlarmClock=AlarmClock;
