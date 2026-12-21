const {createElement}=require("react");
const {LinearEnergyLightbulbExclamation}=require("../icons/LinearEnergyLightbulbExclamation.cjs");
const styles={linear:LinearEnergyLightbulbExclamation};
function LightbulbExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LightbulbExclamation=LightbulbExclamation;
