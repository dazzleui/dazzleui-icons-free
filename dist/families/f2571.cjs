const {createElement}=require("react");
const {LinearEnergyBatteryFull}=require("../icons/LinearEnergyBatteryFull.cjs");
const styles={linear:LinearEnergyBatteryFull};
function BatteryFull({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BatteryFull=BatteryFull;
