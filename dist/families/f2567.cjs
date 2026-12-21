const {createElement}=require("react");
const {LinearEnergyBatteryBoltAlt}=require("../icons/LinearEnergyBatteryBoltAlt.cjs");
const styles={linear:LinearEnergyBatteryBoltAlt};
function BatteryBoltAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BatteryBoltAlt=BatteryBoltAlt;
