const {createElement}=require("react");
const {LinearEnergyLightbulb}=require("../icons/LinearEnergyLightbulb.cjs");
const styles={linear:LinearEnergyLightbulb};
function Lightbulb({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Lightbulb=Lightbulb;
