const {createElement}=require("react");
const {LinearDevicesMonitor}=require("../icons/LinearDevicesMonitor.cjs");
const styles={linear:LinearDevicesMonitor};
function Monitor({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Monitor=Monitor;
