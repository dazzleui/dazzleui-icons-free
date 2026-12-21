const {createElement}=require("react");
const {LinearDevicesMonitorAlt1}=require("../icons/LinearDevicesMonitorAlt1.cjs");
const styles={linear:LinearDevicesMonitorAlt1};
function MonitorAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorAlt1=MonitorAlt1;
