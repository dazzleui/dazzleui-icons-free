const {createElement}=require("react");
const {LinearEnergyBatteryBolt}=require("../icons/LinearEnergyBatteryBolt.cjs");
const styles={linear:LinearEnergyBatteryBolt};
function BatteryBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BatteryBolt=BatteryBolt;
