const {createElement}=require("react");
const {LinearEnergyMonitorSun}=require("../icons/LinearEnergyMonitorSun.cjs");
const styles={linear:LinearEnergyMonitorSun};
function MonitorSun({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorSun=MonitorSun;
