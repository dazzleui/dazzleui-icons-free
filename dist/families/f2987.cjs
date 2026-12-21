const {createElement}=require("react");
const {LinearMedicalHealthMonitorHeartRate}=require("../icons/LinearMedicalHealthMonitorHeartRate.cjs");
const styles={linear:LinearMedicalHealthMonitorHeartRate};
function MonitorHeartRate({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorHeartRate=MonitorHeartRate;
