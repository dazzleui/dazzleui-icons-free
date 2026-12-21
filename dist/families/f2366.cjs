const {createElement}=require("react");
const {LinearDevicesMonitorAlt2}=require("../icons/LinearDevicesMonitorAlt2.cjs");
const styles={linear:LinearDevicesMonitorAlt2};
function MonitorAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorAlt2=MonitorAlt2;
