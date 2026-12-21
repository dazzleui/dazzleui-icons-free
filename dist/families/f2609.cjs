const {createElement}=require("react");
const {LinearEnergyMoon}=require("../icons/LinearEnergyMoon.cjs");
const styles={linear:LinearEnergyMoon};
function Moon({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Moon=Moon;
