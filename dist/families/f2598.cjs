const {createElement}=require("react");
const {LinearEnergyLightbulbAlt}=require("../icons/LinearEnergyLightbulbAlt.cjs");
const styles={linear:LinearEnergyLightbulbAlt};
function LightbulbAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LightbulbAlt=LightbulbAlt;
