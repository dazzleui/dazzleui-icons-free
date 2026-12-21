const {createElement}=require("react");
const {LinearMedicalHealthMonitorMedical}=require("../icons/LinearMedicalHealthMonitorMedical.cjs");
const styles={linear:LinearMedicalHealthMonitorMedical};
function MonitorMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorMedical=MonitorMedical;
