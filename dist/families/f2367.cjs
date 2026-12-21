const {createElement}=require("react");
const {LinearDevicesMonitorAlt3}=require("../icons/LinearDevicesMonitorAlt3.cjs");
const styles={linear:LinearDevicesMonitorAlt3};
function MonitorAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorAlt3=MonitorAlt3;
