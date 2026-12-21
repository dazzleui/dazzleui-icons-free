const {createElement}=require("react");
const {LinearEnergyGlobeAlt}=require("../icons/LinearEnergyGlobeAlt.cjs");
const styles={linear:LinearEnergyGlobeAlt};
function EnergyGlobeAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.EnergyGlobeAlt=EnergyGlobeAlt;
