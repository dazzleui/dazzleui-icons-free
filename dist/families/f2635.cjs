const {createElement}=require("react");
const {LinearEnergyWind}=require("../icons/LinearEnergyWind.cjs");
const styles={linear:LinearEnergyWind};
function Wind({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Wind=Wind;
