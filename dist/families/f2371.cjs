const {createElement}=require("react");
const {LinearDevicesMonitorAlt}=require("../icons/LinearDevicesMonitorAlt.cjs");
const styles={linear:LinearDevicesMonitorAlt};
function MonitorAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorAlt=MonitorAlt;
