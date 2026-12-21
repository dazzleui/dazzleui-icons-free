const {createElement}=require("react");
const {LinearDevicesMonitorAlt6}=require("../icons/LinearDevicesMonitorAlt6.cjs");
const styles={linear:LinearDevicesMonitorAlt6};
function MonitorAlt6({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorAlt6=MonitorAlt6;
