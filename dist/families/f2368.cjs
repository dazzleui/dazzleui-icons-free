const {createElement}=require("react");
const {LinearDevicesMonitorAlt4}=require("../icons/LinearDevicesMonitorAlt4.cjs");
const styles={linear:LinearDevicesMonitorAlt4};
function MonitorAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorAlt4=MonitorAlt4;
