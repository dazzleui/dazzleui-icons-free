const {createElement}=require("react");
const {LinearDevicesMonitorAlt5}=require("../icons/LinearDevicesMonitorAlt5.cjs");
const styles={linear:LinearDevicesMonitorAlt5};
function MonitorAlt5({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorAlt5=MonitorAlt5;
