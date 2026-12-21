const {createElement}=require("react");
const {LinearEnergyBolt}=require("../icons/LinearEnergyBolt.cjs");
const styles={linear:LinearEnergyBolt};
function Bolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Bolt=Bolt;
