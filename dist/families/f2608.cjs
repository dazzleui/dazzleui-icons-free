const {createElement}=require("react");
const {LinearEnergyMonitorWater}=require("../icons/LinearEnergyMonitorWater.cjs");
const styles={linear:LinearEnergyMonitorWater};
function MonitorWater({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MonitorWater=MonitorWater;
