const {createElement}=require("react");
const {LinearEnergyShieldBolt}=require("../icons/LinearEnergyShieldBolt.cjs");
const styles={linear:LinearEnergyShieldBolt};
function ShieldBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ShieldBolt=ShieldBolt;
